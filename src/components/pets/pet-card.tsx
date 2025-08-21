
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Pet } from '@/types';
import { PawPrint, Edit3, Trash2 } from 'lucide-react';

interface PetCardProps {
  pet: Pet;
  onSelectPet: (pet: Pet) => void;
  onEditPet: (pet: Pet) => void; 
  onDeletePet: (petId: string) => void; 
}

export function PetCard({ pet, onSelectPet, onEditPet, onDeletePet }: PetCardProps) {
  const petTypeHint = pet.type.toLowerCase() === 'other' ? 'animal pet' : pet.type.toLowerCase();
  return (
    <Card className="overflow-hidden shadow-lg transition-transform hover:scale-[1.02] hover:shadow-xl flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={pet.imageUrl || `https://placehold.co/300x225.png`}
            alt={pet.name}
            layout="fill"
            objectFit="cover"
            data-ai-hint={pet.imageUrl ? `${petTypeHint} portrait` : `${petTypeHint} illustration`}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl font-semibold text-primary">{pet.name}</CardTitle>
        <CardDescription className="flex items-center gap-1 text-sm text-muted-foreground">
          <PawPrint className="h-4 w-4" />
          {pet.type} - {pet.age} months old
        </CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0">
        <Button variant="outline" size="sm" onClick={() => onSelectPet(pet)}>View Details</Button>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEditPet(pet)} aria-label={`Edit ${pet.name}`}>
            <Edit3 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onDeletePet(pet.id)} className="text-destructive hover:text-destructive/80 hover:bg-destructive/10" aria-label={`Delete ${pet.name}`}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
