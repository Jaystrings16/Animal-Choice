
import type { Pet, HealthRecord, DogBreed, FirstAidTip } from '@/types';

// Note: This mock data will be largely replaced by Firestore data.
// It's kept here for fallback or for pages not yet migrated.

export const mockPets: Pet[] = [
  // { id: 'pet1', userId: 'user1', name: 'Buddy', type: 'Dog', age: 5, imageUrl: 'https://placehold.co/300x225.png' },
  // { id: 'pet2', userId: 'user1', name: 'Lucy', type: 'Dog', age: 3, imageUrl: 'https://placehold.co/300x225.png' },
  // { id: 'pet3', userId: 'user2', name: 'Whiskers', type: 'Cat', age: 7, imageUrl: 'https://placehold.co/300x225.png' },
];

export const mockHealthRecords: HealthRecord[] = [
  // { id: 'hr1', petId: 'pet1', userId: 'user1', treatment: 'Annual Checkup', date: new Date(2023, 5, 15).toISOString(), notes: 'No adverse reactions.' },
  // { id: 'hr2', petId: 'pet1', userId: 'user1', treatment: 'Flea and Tick Prevention', date: new Date(2023, 6, 1).toISOString() },
];

export const mockDogBreeds: DogBreed[] = [
  { 
    id: 'breed1', 
    breedName: 'Labrador Retriever', 
    description: 'Friendly, outgoing, and high-spirited companions who have more than enough affection to go around for a family looking for a medium-to-large dog.',
    imageUrl: 'https:\/\/images.dog.ceo\/breeds\/labrador\/n02099712_6775.jpg',
    temperament: 'Friendly, Active, Outgoing',
    size: 'Large',
    lifespan: '10-12 years'
  },
  { 
    id: 'breed2', 
    breedName: 'German Shepherd', 
    description: 'Generally considered dogkind\'s finest all-purpose worker, the German Shepherd Dog is a large, agile, muscular dog of noble character and high intelligence.',
    imageUrl: 'https://images.dog.ceo/breeds/germanshepherd/n02106662_320.jpg',
    temperament: 'Confident, Courageous, Smart',
    size: 'Large',
    lifespan: '9-13 years'
  },
  { 
    id: 'breed3', 
    breedName: 'Golden Retriever', 
    description: 'The Golden Retriever is a sturdy, muscular dog of medium size, famous for the dense, lustrous coat of gold that gives the breed its name.',
    imageUrl: 'https://images.dog.ceo/breeds/retriever-golden/PXL_20220624_150113115.MP_2.jpg',
    temperament: 'Intelligent, Friendly, Devoted',
    size: 'Large',
    lifespan: '10-12 years'
  },
  { 
    id: 'breed4', 
    breedName: 'Beagle', 
    description: 'Beagles are merry and fun loving, but also inquisitive, determined, and focused on food.',
    imageUrl: 'https://images.dog.ceo/breeds/beagle/n02088364_16695.jpg',
    temperament: 'Friendly, Curious, Merry',
    size: 'Medium',
    lifespan: '12-15 years'
  },
  { 
    id: 'breed5', 
    breedName: 'Poodle (Standard)', 
    description: 'Poodles are exceptionally smart, active and excel in obedience training. The Standard Poodle is the oldest of the three Poodle varieties.',
    imageUrl: 'https://images.dog.ceo/breeds/poodle-standard/n02113799_2932.jpg',
    temperament: 'Active, Proud, Very Smart',
    size: 'Large',
    lifespan: '10-18 years'
  },
  {
    id: 'breed6',
    breedName: 'Bulldog',
    description: 'Kind but courageous, friendly but dignified, the Bulldog is a thick-set, low-slung, well-muscled bruiser whose "sourmug" face is the universal symbol of courage and tenacity.',
    imageUrl: 'https://images.dog.ceo/breeds/bulldog-english/jager-2.jpg',
    temperament: 'Friendly, Courageous, Calm',
    size: 'Medium',
    lifespan: '8-10 years'  
  },
   {
    id: 'breed7',
    breedName: 'Siberian Husky',
    description: 'Siberian Huskies are compact, thickly coated, working sled dogs of medium size and great endurance. They are friendly, fastidious, and dignified.',
    imageUrl: 'https://images.dog.ceo/breeds/husky/n02110185_698.jpg',
    temperament: 'Loyal, Mischievous, Outgoing',
    size: 'Medium',
    lifespan: '12-14 years'
  }
];

export const mockFirstAidTips: FirstAidTip[] = [
  {
    id: 'tip1',
    category: 'Choking',
    title: 'Pet Choking: What to Do',
    description: 'If your pet is choking, it\'s crucial to act quickly. Knowing these steps can save their life.',
    steps: [
      'Carefully look into your pet\'s mouth. If you can see the object, try to gently remove it with your fingers or pliers. Be cautious not to push it further down.',
      'If you cannot see or safely remove the object, and your pet is small, hold them upside down by their hind legs and try to dislodge the object with a firm shake or gentle pats on their back between the shoulder blades.',
      'For larger dogs, perform the Heimlich maneuver: With the dog standing or lying on their side, place your fist just behind their ribs. Give several sharp thrusts inward and upward.',
      'Even if you successfully dislodge the object, take your pet to the vet immediately for an examination, as there could be internal damage or remaining fragments.'
    ],
    imageUrl: 'https://www.bing.com/th/id/OIP.dZLyuiSWqW4ry1T58z9WmwHaDt?w=273&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.7&pid=3.1&rm=2',
  },
  {
    id: 'tip2',
    category: 'Bleeding',
    title: 'Controlling Minor Bleeding',
    description: 'For minor cuts or scrapes, these steps can help control bleeding until you can see a vet if needed.',
    steps: [
      'Apply firm, direct pressure to the wound using a clean cloth, sterile gauze, or even your hand.',
      'Maintain pressure for at least 3-5 minutes without peeking. This allows clotting to begin.',
      'If possible, elevate the injured area above the level of the heart to help reduce blood flow.',
      'If bleeding is severe, spurting, or doesn\'t stop after 10-15 minutes of pressure, seek veterinary attention immediately. Do not use tourniquets unless specifically instructed by a vet in a life-threatening situation.'
    ],
    imageUrl: 'https://www.bing.com/th/id/OIP.HZKwXqVx4i9HV-5y1oMXDgHaEK?w=263&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.7&pid=3.1&rm=2',
  },
  {
    id: 'tip3',
    category: 'Poisoning',
    title: 'Suspected Poisoning Actions',
    description: 'If you suspect your pet has ingested something toxic, time is of the essence. Do not wait for symptoms to appear.',
    steps: [
      'Immediately remove your pet from the source of the poison.',
      'Call your veterinarian or a dedicated Pet Poison Helpline (e.g., ASPCA Animal Poison Control Center or Pet Poison Helpline - fees may apply). Have the suspected poison (packaging, plant sample) available if possible.',
      'Do NOT induce vomiting unless specifically instructed by a veterinary professional. Some substances can cause more harm if vomited.',
      'Follow the veterinarian\'s or poison control\'s instructions precisely. Be prepared to take your pet to the vet immediately.'
    ],
    imageUrl: 'https://www.bing.com/th/id/OIP.jFy1YeewR2m2O-JsBcjSGgHaEl?w=202&h=200&c=8&rs=1&qlt=90&o=6&dpr=1.7&pid=3.1&rm=2',
  },
  {
    id: 'tip4',
    category: 'Burns',
    title: 'Treating Minor Thermal Burns',
    description: 'For minor thermal burns (e.g., from hot liquids or surfaces). Severe burns require immediate vet care.',
    steps: [
      'Immediately apply cool (not ice-cold) water or a cool compress to the burned area for 10-15 minutes. Do not use ice, as it can cause further tissue damage.',
      'Do NOT apply ointments, butter, or other home remedies to the burn, as these can trap heat and promote infection.',
      'Cover the burn loosely with a sterile, non-stick dressing if available, or a clean, dry cloth.',
      'Consult your veterinarian, even for minor burns, as they can become infected or may be more severe than they appear. Pain relief may also be needed.'
    ],
    imageUrl: 'https://th.bing.com/th/id/OIP.IGhkbfppNextWNCBbCGjsAHaJ4?w=162&h=216&c=7&r=0&o=7&cb=iwp2&dpr=1.7&pid=1.7&rm=3',
  },
   {
    id: 'tip5',
    category: 'Heatstroke',
    title: 'Recognizing & Responding to Heatstroke',
    description: 'Heatstroke is a life-threatening emergency. Act fast.',
    steps: [
      'Recognize signs: Heavy panting, excessive drooling, lethargy, vomiting, diarrhea, bright red gums, stumbling, collapse, seizures.',
      'Immediately move your pet to a cooler, shaded area or an air-conditioned space.',
      'Offer small amounts of cool (not ice-cold) water. Do not force them to drink.',
      'Apply cool (not ice-cold) water to their body, focusing on the groin, armpits, neck, and paws. You can use wet towels. Avoid covering them completely with a wet towel as it can trap heat.',
      'Transport your pet to a veterinarian IMMEDIATELY, even if they seem to recover. Internal damage can occur.',
    ],
    imageUrl: 'https://th.bing.com/th?&id=OVP.gyTJKGlr5Wo_-pvJ78SOGQHgFo&w=321&h=180&c=7&pid=2.1&rs=1',
  }
];

