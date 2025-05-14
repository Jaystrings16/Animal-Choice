
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Pet } from '@/types';
import { PawPrint, Edit3, Trash2 } from 'lucide-react';

interface PetCardProps {
  pet: Pet;
  onSelectPet: (pet: Pet) => void;
  onEditPet: (pet: Pet) => void; // Placeholder for edit functionality
  onDeletePet: (petId: string) => void; // Placeholder for delete functionality
}

export function PetCard({ pet, onSelectPet, onEditPet, onDeletePet }: PetCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg transition-transform hover:scale-105">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={pet.imageUrl || `https://placehold.co/300x200.png?text=${pet.name}`}
            alt={pet.name}
            layout="fill"
            objectFit="cover"
            data-ai-hint={`${pet.type.toLowerCase()} animal`}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="text-xl font-semibold text-primary">{pet.name}</CardTitle>
        <CardDescription className="flex items-center gap-1 text-sm text-muted-foreground">
          <PawPrint className="h-4 w-4" />
          {pet.type} - {pet.age} years old
        </CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between p-4 pt-0">
        <Button variant="outline" size="sm" onClick={() => onSelectPet(pet)}>View Details</Button>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={() => onEditPet(pet)} aria-label={`Edit ${pet.name}`}>
            <Edit3 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onDeletePet(pet.id)} className="text-destructive hover:text-destructive/80" aria-label={`Delete ${pet.name}`}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
