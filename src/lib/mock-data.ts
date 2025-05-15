
import type { Pet, HealthRecord, DogBreed, FirstAidTip } from '@/types';

export const mockPets: Pet[] = [
  { id: 'pet1', name: 'Buddy', type: 'Dog', age: 5, imageUrl: 'https://placehold.co/300x300.png' },
  { id: 'pet2', name: 'Lucy', type: 'Dog', age: 3, imageUrl: 'https://placehold.co/300x300.png' },
  { id: 'pet3', name: 'Whiskers', type: 'Cat', age: 7, imageUrl: 'https://placehold.co/300x300.png' },
];

export const mockHealthRecords: HealthRecord[] = [
  { id: 'hr1', petId: 'pet1', treatment: 'Annual Checkup', date: new Date(2023, 5, 15).toISOString(), notes: 'No adverse reactions.' },
  { id: 'hr2', petId: 'pet1', treatment: 'Flea and Tick Prevention', date: new Date(2023, 6, 1).toISOString() },
  { id: 'hr3', petId: 'pet2', treatment: 'Dental Cleaning', date: new Date(2023, 4, 20).toISOString(), notes: 'Mild tartar buildup removed.' },
  { id: 'hr4', petId: 'pet1', treatment: 'Rabies Vaccination', date: new Date(2023, 7, 1).toISOString(), notes: '3-year booster.' },
  { id: 'hr5', petId: 'pet2', treatment: 'Annual Canine Distemper Shot', date: new Date(2023, 8, 5).toISOString() },
  { id: 'hr6', petId: 'pet3', treatment: 'FVRCP Vaccination (Booster)', date: new Date(2023, 9, 10).toISOString(), notes: 'All good.' },
  { id: 'hr7', petId: 'pet1', treatment: 'Bordetella Vaccination', date: new Date(2023, 7, 1).toISOString(), notes: 'For kennel visit.' },
  { id: 'hr8', petId: 'pet3', treatment: 'Leukemia Virus Shot', date: new Date(2022, 11, 10).toISOString() },
];

export const mockDogBreeds: DogBreed[] = [
  { 
    id: 'breed1', 
    breedName: 'Labrador Retriever', 
    description: 'Friendly, outgoing, and high-spirited companions who have more than enough affection to go around.',
    imageUrl: 'https://placehold.co/400x300.png',
    temperament: 'Friendly, Active, Outgoing',
    size: 'Large',
    lifespan: '10-12 years'
  },
  { 
    id: 'breed2', 
    breedName: 'German Shepherd', 
    description: 'Smart, confident, courageous, and steady; a true dog lover\'s dog.',
    imageUrl: 'https://placehold.co/400x300.png',
    temperament: 'Confident, Courageous, Smart',
    size: 'Large',
    lifespan: '9-13 years'
  },
  { 
    id: 'breed3', 
    breedName: 'Golden Retriever', 
    description: 'Intelligent, friendly, and devoted. Known for their lustrous golden coat.',
    imageUrl: 'https://placehold.co/400x300.png',
    temperament: 'Intelligent, Friendly, Devoted',
    size: 'Large',
    lifespan: '10-12 years'
  },
  { 
    id: 'breed4', 
    breedName: 'Beagle', 
    description: 'Merry and fun-loving, but also inquisitive, determined, and focused on food.',
    imageUrl: 'https://placehold.co/400x300.png',
    temperament: 'Friendly, Curious, Merry',
    size: 'Medium',
    lifespan: '12-15 years'
  },
];

export const mockFirstAidTips: FirstAidTip[] = [
  {
    id: 'tip1',
    category: 'Choking',
    title: 'Pet Choking: What to Do',
    description: 'If your pet is choking, it\'s crucial to act quickly. Knowing these steps can save their life.',
    steps: [
      'Look in your pet\'s mouth and try to remove the object if visible. Be careful not to push it further down.',
      'If you can\'t remove it, perform a modified Heimlich maneuver appropriate for your pet\'s size.',
      'Even if you dislodge the object, take your pet to the vet immediately for a check-up.'
    ],
    imageUrl: 'https://placehold.co/400x250.png',
  },
  {
    id: 'tip2',
    category: 'Bleeding',
    title: 'Controlling Minor Bleeding',
    description: 'For minor cuts or scrapes, these steps can help control bleeding.',
    steps: [
      'Apply direct pressure to the wound using a clean cloth or bandage.',
      'Elevate the injured area if possible.',
      'If bleeding is severe or doesn\'t stop within 5-10 minutes, seek veterinary attention immediately.'
    ],
    imageUrl: 'https://placehold.co/400x250.png',
  },
  {
    id: 'tip3',
    category: 'Poisoning',
    title: 'Suspected Poisoning',
    description: 'If you suspect your pet has ingested something toxic, time is of the essence.',
    steps: [
      'Immediately call your veterinarian or a pet poison control hotline.',
      'Do NOT induce vomiting unless specifically instructed by a professional.',
      'If possible, identify the substance ingested and have the packaging or label available for the vet.'
    ],
    imageUrl: 'https://placehold.co/400x250.png',
  },
];
