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
import type { UserProfile, Pet, HealthRecord, AppointmentReminder } from '@/types';

// Helper to safely convert Firestore Timestamps
const toDateSafe = (val: any): Date | null =>
  val instanceof Timestamp ? val.toDate() : null;

// ==========================
// User Profile
// ==========================
export const createUserProfile = async (
  uid: string,
  data: Omit<UserProfile, 'uid' | 'createdAt' | 'updatedAt'>
): Promise<UserProfile> => {
  const userProfileData: UserProfile = { 
    ...data, 
    uid, 
    createdAt: serverTimestamp(), 
    updatedAt: serverTimestamp() 
  } as any;
  
  await setDoc(doc(db, 'users', uid), userProfileData);

  // Immediate fallback for UI
  return { ...data, uid, createdAt: new Date(), updatedAt: new Date() } as UserProfile;
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return {
      ...data,
      createdAt: toDateSafe(data.createdAt),
      updatedAt: toDateSafe(data.updatedAt),
    } as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { ...data, updatedAt: serverTimestamp() });
};

// ==========================
// Pet
// ==========================
export const addPet = async (
  userId: string,
  petData: Omit<Pet, 'id' | 'userId' | 'createdAt' | 'updatedAt'>
): Promise<Pet> => {
  const fullPetData = { 
    ...petData, 
    userId, 
    createdAt: serverTimestamp(), 
    updatedAt: serverTimestamp() 
  };
  const docRef = await addDoc(collection(db, 'pets'), fullPetData);

  return { ...petData, id: docRef.id, userId, createdAt: new Date(), updatedAt: new Date() } as Pet;
};

export const getPets = async (userId: string): Promise<Pet[]> => {
  const q = query(collection(db, 'pets'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return { 
      id: docSnap.id, 
      ...data,
      createdAt: toDateSafe(data.createdAt),
      updatedAt: toDateSafe(data.updatedAt),
    } as Pet;
  });
};

export const getPet = async (petId: string): Promise<Pet | null> => {
  const docRef = doc(db, 'pets', petId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return { 
      id: docSnap.id, 
      ...data,
      createdAt: toDateSafe(data.createdAt),
      updatedAt: toDateSafe(data.updatedAt),
    } as Pet;
  }
  return null;
};

export const updatePet = async (
  petId: string, 
  data: Partial<Omit<Pet, 'id' | 'userId' | 'createdAt'>>
): Promise<void> => {
  const petRef = doc(db, 'pets', petId);
  await updateDoc(petRef, { ...data, updatedAt: serverTimestamp() });
};

export const deletePet = async (petId: string): Promise<void> => {
  await deleteDoc(doc(db, 'pets', petId));

  // Delete related health records
  const healthRecordsQuery = query(collection(db, 'healthRecords'), where('petId', '==', petId));
  const healthRecordsSnap = await getDocs(healthRecordsQuery);
  healthRecordsSnap.forEach(async (docSnap) => {
    await deleteDoc(doc(db, 'healthRecords', docSnap.id));
  });

  // Delete related reminders
  const remindersQuery = query(collection(db, 'appointmentReminders'), where('petId', '==', petId));
  const remindersSnap = await getDocs(remindersQuery);
  remindersSnap.forEach(async (docSnap) => {
    await deleteDoc(doc(db, 'appointmentReminders', docSnap.id));
  });
};

// ==========================
// Health Records
// ==========================
export const addHealthRecord = async (
  userId: string, 
  petId: string, 
  recordData: Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt' | 'updatedAt'>
): Promise<HealthRecord> => {
  const fullRecordData = { 
    ...recordData, 
    petId, 
    userId, 
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(), 
  };
  const docRef = await addDoc(collection(db, 'healthRecords'), fullRecordData);

  return { ...recordData, id: docRef.id, petId, userId, createdAt: new Date(), updatedAt: new Date() } as HealthRecord;
};

export const getHealthRecords = async (petId: string): Promise<HealthRecord[]> => {
  const q = query(collection(db, 'healthRecords'), where('petId', '==', petId), orderBy('date', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return { 
      id: docSnap.id, 
      ...data,
      createdAt: toDateSafe(data.createdAt),
      updatedAt: toDateSafe(data.updatedAt),
    } as HealthRecord;
  });
};

export const updateHealthRecord = async (
  recordId: string, 
  data: Partial<Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>>
): Promise<void> => {
  const recordRef = doc(db, 'healthRecords', recordId);
  await updateDoc(recordRef, { ...data, updatedAt: serverTimestamp() });
};

export const deleteHealthRecord = async (recordId: string): Promise<void> => {
  await deleteDoc(doc(db, 'healthRecords', recordId));
};

// ==========================
// Appointment Reminders
// ==========================
export const addAppointmentReminder = async (
  reminderData: Omit<AppointmentReminder, 'id' | 'createdAt' | 'updatedAt'>
): Promise<AppointmentReminder> => {
  const fullReminderData = {
    ...reminderData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const docRef = await addDoc(collection(db, 'appointmentReminders'), fullReminderData);

  return { ...reminderData, id: docRef.id, createdAt: new Date(), updatedAt: new Date() } as AppointmentReminder;
};

export const getAppointmentRemindersByVetId = async (vetId: string): Promise<AppointmentReminder[]> => {
  const q = query(
    collection(db, 'appointmentReminders'),
    where('vetId', '==', vetId),
    orderBy('reminderDate', 'asc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      reminderDate: data.reminderDate,
      createdAt: toDateSafe(data.createdAt),
      updatedAt: toDateSafe(data.updatedAt),
    } as AppointmentReminder;
  });
};

export const getAppointmentRemindersForPetOwnerId = async (petOwnerId: string): Promise<AppointmentReminder[]> => {
  const q = query(
    collection(db, 'appointmentReminders'),
    where('petOwnerId', '==', petOwnerId),
    orderBy('reminderDate', 'asc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      reminderDate: data.reminderDate,
      createdAt: toDateSafe(data.createdAt),
      updatedAt: toDateSafe(data.updatedAt),
    } as AppointmentReminder;
  });
};

// ==========================
// Generic Pagination
// ==========================
export const getPaginatedCollection = async (
  collectionName: string,
  itemsPerPage: number,
  lastVisibleDoc: QueryDocumentSnapshot<DocumentData> | null = null,
  userId?: string
) => {
  const baseCollection = collection(db, collectionName);
  
  const constraints: any[] = [orderBy('createdAt', 'desc'), limit(itemsPerPage)];
  if (userId) {
    constraints.unshift(where('userId', '==', userId));
  }
  if (lastVisibleDoc) {
    constraints.push(startAfter(lastVisibleDoc));
  }

  const q = query(baseCollection, ...constraints);

  const documentSnapshots = await getDocs(q);
  const data = documentSnapshots.docs.map(docSnap => {
    const d = docSnap.data();
    return { 
      id: docSnap.id, 
      ...d, 
      createdAt: toDateSafe(d.createdAt),
      updatedAt: toDateSafe(d.updatedAt),
    };
  });
  const newLastVisibleDoc = documentSnapshots.docs[documentSnapshots.docs.length - 1];
  
  return { data, lastVisibleDoc: newLastVisibleDoc };
};
