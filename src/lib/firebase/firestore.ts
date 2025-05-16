
import {
  doc,
  setDoc,
  getDoc,
  addDoc,
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
  orderBy,
  limit,
  startAfter,
  DocumentData,
  QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from './config';
import type { UserProfile, Pet, HealthRecord } from '@/types';

// User Profile
export const createUserProfile = async (uid: string, data: Omit<UserProfile, 'uid'>): Promise<UserProfile> => {
  const userProfileData: UserProfile = { ...data, uid };
  await setDoc(doc(db, 'users', uid), { ...userProfileData, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return userProfileData;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data() as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { ...data, updatedAt: serverTimestamp() });
};


// Pet
export const addPet = async (userId: string, petData: Omit<Pet, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<Pet> => {
  const fullPetData = { 
    ...petData, 
    userId, 
    createdAt: serverTimestamp() as Timestamp, // Cast for type consistency, Firestore handles actual timestamp
    updatedAt: serverTimestamp() as Timestamp 
  };
  const docRef = await addDoc(collection(db, 'pets'), fullPetData);
  return { ...petData, id: docRef.id, userId, createdAt: new Date() as any, updatedAt: new Date() as any }; // Return with ID and JS Dates for immediate use
};

export const getPets = async (userId: string): Promise<Pet[]> => {
  const q = query(collection(db, 'pets'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() } as Pet));
};

export const getPet = async (petId: string): Promise<Pet | null> => {
  const docRef = doc(db, 'pets', petId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Pet;
  }
  return null;
};

export const updatePet = async (petId: string, data: Partial<Omit<Pet, 'id' | 'userId' | 'createdAt'>>): Promise<void> => {
  const petRef = doc(db, 'pets', petId);
  await updateDoc(petRef, { ...data, updatedAt: serverTimestamp() });
};

export const deletePet = async (petId: string): Promise<void> => {
  // Consider deleting related health records as well in a transaction or batched write
  await deleteDoc(doc(db, 'pets', petId));
};


// Health Records
export const addHealthRecord = async (userId: string, petId: string, recordData: Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>): Promise<HealthRecord> => {
  const fullRecordData = { 
    ...recordData, 
    petId, 
    userId, 
    createdAt: serverTimestamp() as Timestamp 
  };
  const docRef = await addDoc(collection(db, 'healthRecords'), fullRecordData);
  return { ...recordData, id: docRef.id, petId, userId, createdAt: new Date() as any };
};

export const getHealthRecords = async (petId: string): Promise<HealthRecord[]> => {
  const q = query(collection(db, 'healthRecords'), where('petId', '==', petId), orderBy('date', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() } as HealthRecord));
};

export const updateHealthRecord = async (recordId: string, data: Partial<Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>>): Promise<void> => {
  const recordRef = doc(db, 'healthRecords', recordId);
  await updateDoc(recordRef, { ...data, updatedAt: serverTimestamp() }); // Assuming you add updatedAt to HealthRecord
};

export const deleteHealthRecord = async (recordId: string): Promise<void> => {
  await deleteDoc(doc(db, 'healthRecords', recordId));
};


// Generic pagination example (can be adapted for pets, records, etc.)
export const getPaginatedCollection = async (
  collectionName: string,
  itemsPerPage: number,
  lastVisibleDoc: QueryDocumentSnapshot<DocumentData> | null = null,
  userId?: string // Optional: for user-specific collections like pets
) => {
  let q;
  const baseCollection = collection(db, collectionName);
  
  const constraints = [orderBy('createdAt', 'desc'), limit(itemsPerPage)];
  if (userId) {
    constraints.unshift(where('userId', '==', userId));
  }
  if (lastVisibleDoc) {
    constraints.push(startAfter(lastVisibleDoc));
  }

  q = query(baseCollection, ...constraints);

  const documentSnapshots = await getDocs(q);
  const data = documentSnapshots.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
  const newLastVisibleDoc = documentSnapshots.docs[documentSnapshots.docs.length - 1];
  
  return { data, lastVisibleDoc: newLastVisibleDoc };
};
