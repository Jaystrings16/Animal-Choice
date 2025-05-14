
export interface Pet {
  id: string;
  name: string;
  type: 'Dog' | 'Cat' | 'Other';
  age: number;
  imageUrl?: string;
  userId?: string; // In a real app, this would link to the user
}

export interface HealthRecord {
  id: string;
  petId: string;
  treatment: string;
  date: string; // ISO date string
  notes?: string;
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

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}
