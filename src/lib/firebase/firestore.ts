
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

// User Profile
export const createUserProfile = async (uid: string, data: Omit<UserProfile, 'uid' | 'createdAt' | 'updatedAt'>): Promise<UserProfile> => {
  const now = serverTimestamp() as Timestamp;
  const userProfileData: UserProfile = { ...data, uid, createdAt: now, updatedAt: now };
  await setDoc(doc(db, 'users', uid), userProfileData);
  // For immediate use in UI, convert serverTimestamp placeholders to JS Date if needed, or handle appropriately
  return { ...userProfileData, createdAt: new Date() as any, updatedAt: new Date() as any };
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const docRef = doc(db, 'users', uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    // Convert Firestore Timestamps to JS Dates for easier use in components
    return {
        ...data,
        createdAt: (data.createdAt as Timestamp)?.toDate(),
        updatedAt: (data.updatedAt as Timestamp)?.toDate(),
    } as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { ...data, updatedAt: serverTimestamp() });
};


// Pet
export const addPet = async (userId: string, petData: Omit<Pet, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<Pet> => {
  const now = serverTimestamp() as Timestamp;
  const fullPetData = { 
    ...petData, 
    userId, 
    createdAt: now, 
    updatedAt: now 
  };
  const docRef = await addDoc(collection(db, 'pets'), fullPetData);
  return { ...petData, id: docRef.id, userId, createdAt: new Date() as any, updatedAt: new Date() as any };
};

export const getPets = async (userId: string): Promise<Pet[]> => {
  const q = query(collection(db, 'pets'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
      const data = docSnap.data();
      return { 
          id: docSnap.id, 
          ...data,
          createdAt: (data.createdAt as Timestamp)?.toDate(),
          updatedAt: (data.updatedAt as Timestamp)?.toDate(),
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
        createdAt: (data.createdAt as Timestamp)?.toDate(),
        updatedAt: (data.updatedAt as Timestamp)?.toDate(),
    } as Pet;
  }
  return null;
};

export const updatePet = async (petId: string, data: Partial<Omit<Pet, 'id' | 'userId' | 'createdAt'>>): Promise<void> => {
  const petRef = doc(db, 'pets', petId);
  await updateDoc(petRef, { ...data, updatedAt: serverTimestamp() });
};

export const deletePet = async (petId: string): Promise<void> => {
  await deleteDoc(doc(db, 'pets', petId));
  // Consider deleting related health records and appointment reminders as well
  const healthRecordsQuery = query(collection(db, 'healthRecords'), where('petId', '==', petId));
  const healthRecordsSnap = await getDocs(healthRecordsQuery);
  healthRecordsSnap.forEach(async (docSnap) => {
    await deleteDoc(doc(db, 'healthRecords', docSnap.id));
  });

  const remindersQuery = query(collection(db, 'appointmentReminders'), where('petId', '==', petId));
  const remindersSnap = await getDocs(remindersQuery);
  remindersSnap.forEach(async (docSnap) => {
    await deleteDoc(doc(db, 'appointmentReminders', docSnap.id));
  });
};


// Health Records
export const addHealthRecord = async (userId: string, petId: string, recordData: Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<HealthRecord> => {
  const now = serverTimestamp() as Timestamp;
  const fullRecordData = { 
    ...recordData, 
    petId, 
    userId, 
    createdAt: now,
    updatedAt: now, // Add updatedAt on creation as well
  };
  const docRef = await addDoc(collection(db, 'healthRecords'), fullRecordData);
  return { ...recordData, id: docRef.id, petId, userId, createdAt: new Date() as any, updatedAt: new Date() as any };
};

export const getHealthRecords = async (petId: string): Promise<HealthRecord[]> => {
  const q = query(collection(db, 'healthRecords'), where('petId', '==', petId), orderBy('date', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
      const data = docSnap.data();
      return { 
          id: docSnap.id, 
          ...data,
          createdAt: (data.createdAt as Timestamp)?.toDate(),
          updatedAt: (data.updatedAt as Timestamp)?.toDate(),
      } as HealthRecord;
  });
};

export const updateHealthRecord = async (recordId: string, data: Partial<Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>>): Promise<void> => {
  const recordRef = doc(db, 'healthRecords', recordId);
  await updateDoc(recordRef, { ...data, updatedAt: serverTimestamp() });
};

export const deleteHealthRecord = async (recordId: string): Promise<void> => {
  await deleteDoc(doc(db, 'healthRecords', recordId));
};

// Appointment Reminders
export const addAppointmentReminder = async (
  reminderData: Omit<AppointmentReminder, 'id' | 'createdAt' | 'updatedAt'>
): Promise<AppointmentReminder> => {
  const now = serverTimestamp() as Timestamp;
  const fullReminderData = {
    ...reminderData,
    createdAt: now,
    updatedAt: now,
  };
  const docRef = await addDoc(collection(db, 'appointmentReminders'), fullReminderData);
  return { ...reminderData, id: docRef.id, createdAt: new Date() as any, updatedAt: new Date() as any };
};

export const getAppointmentRemindersByVetId = async (vetId: string): Promise<AppointmentReminder[]> => {
  const q = query(
    collection(db, 'appointmentReminders'),
    where('vetId', '==', vetId),
    orderBy('reminderDate', 'asc') // Show upcoming reminders first
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(docSnap => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      ...data,
      reminderDate: data.reminderDate, // Already a string
      createdAt: (data.createdAt as Timestamp)?.toDate(),
      updatedAt: (data.updatedAt as Timestamp)?.toDate(),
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
      createdAt: (data.createdAt as Timestamp)?.toDate(),
      updatedAt: (data.updatedAt as Timestamp)?.toDate(),
    } as AppointmentReminder;
  });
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
  
  const constraints: any[] = [orderBy('createdAt', 'desc'), limit(itemsPerPage)];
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
