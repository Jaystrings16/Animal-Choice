
export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role?: 'Pet Owner' | 'Vet'; // Role can be optional until set
  createdAt?: Date; // Use JS Date object in app state
  updatedAt?: Date; // Use JS Date object in app state
}

export interface Pet {
  id: string; // Firestore document ID
  userId: string; // Links to UserProfile.uid
  name: string;
  type: 'Dog' | 'Cat' | 'Other';
  age: number; // Age in months
  imageUrl?: string;
  createdAt?: Date; // Use JS Date object in app state
  updatedAt?: Date; // Use JS Date object in app state
}

export interface HealthRecord {
  id: string; // Firestore document ID
  petId: string; // Links to Pet.id
  userId: string; // Links to UserProfile.uid, for easier querying/rules
  treatment: string;
  date: string; // ISO date string is fine for this
  notes?: string;
  createdAt?: Date; // Use JS Date object in app state
  updatedAt?: Date; // Use JS Date object in app state
}

export interface DogBreed {
  id: string;
  breedName: string;
  description: string;
  imageUrl: string;
  temperament?: string;
  size?: string;
  lifespan?: string;
}

export interface FirstAidTip {
  id: string;
  category: string;
  title: string;
  description: string;
  steps: string[];
  imageUrl?: string;
}

export interface AppointmentReminder {
  id: string; // Firestore document ID
  vetId: string; // UID of the vet who set the reminder
  petOwnerId: string; // UID of the pet owner for whom the reminder is set
  petId?: string; // Optional: ID of the specific pet
  petName?: string; // Optional: Name of the specific pet
  reminderTitle: string;
  reminderDate: string; // ISO date string is fine for this
  notes?: string;
  status: 'pending' | 'sent' | 'acknowledged' | 'completed' | 'cancelled'; // Status of the reminder
  createdAt?: Date; // Use JS Date object in app state
  updatedAt?: Date; // Use JS Date object in app state
}
