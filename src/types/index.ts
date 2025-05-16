
export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role?: 'Pet Owner' | 'Vet'; // Role can be optional until set
}

export interface Pet {
  id: string; // Firestore document ID
  userId: string; // Links to UserProfile.uid
  name: string;
  type: 'Dog' | 'Cat' | 'Other';
  age: number;
  imageUrl?: string;
  // Firestore might add createdAt/updatedAt automatically or can be added manually
  createdAt?: firebase.firestore.Timestamp;
  updatedAt?: firebase.firestore.Timestamp;
}

export interface HealthRecord {
  id: string; // Firestore document ID
  petId: string; // Links to Pet.id
  userId: string; // Links to UserProfile.uid, for easier querying/rules
  treatment: string;
  date: string; // ISO date string
  notes?: string;
  createdAt?: firebase.firestore.Timestamp;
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

// This is needed for firebase.firestore.Timestamp type
// It's better to import 'firebase/firestore' but for simplicity here,
// we'll declare a namespace if not using direct imports in all files.
declare global {
  namespace firebase {
    namespace firestore {
      interface Timestamp {
        toDate(): Date;
        // Add other methods if needed
      }
    }
  }
}
