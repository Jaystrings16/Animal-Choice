
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { DogBreed } from '@/types';
import { Bone, Scale, Heart } from 'lucide-react';

interface BreedCardProps {
  breed: DogBreed;
}

export function BreedCard({ breed }: BreedCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg h-full">
      <div className="relative h-56 w-full">
        <Image
          src={breed.imageUrl}
          alt={breed.breedName}
          layout="fill"
          objectFit="cover"
          data-ai-hint="dog breed"
        />
      </div>
      <CardHeader className="p-4">
        <CardTitle className="text-xl font-semibold text-primary flex items-center gap-2">
          <Bone className="h-5 w-5"/> {breed.breedName}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow">
        <CardDescription className="text-sm text-foreground/80 mb-3 line-clamp-3">{breed.description}</CardDescription>
        {breed.temperament && (
           <div className="mb-2">
             <span className="font-semibold text-sm">Temperament: </span>
             <span className="text-sm text-muted-foreground">{breed.temperament}</span>
           </div>
        )}
         <div className="flex flex-wrap gap-2 mt-2 text-xs">
          {breed.size && <Badge variant="secondary" className="flex items-center gap-1"><Scale className="h-3 w-3" /> {breed.size}</Badge>}
          {breed.lifespan && <Badge variant="secondary" className="flex items-center gap-1"><Heart className="h-3 w-3" /> {breed.lifespan}</Badge>}
        </div>
      </CardContent>
      {/* CardFooter can be used for actions if needed in future */}
      {/* <CardFooter className="p-4 pt-0">
        <Button variant="outline" size="sm">Learn More</Button>
      </CardFooter> */}
    </Card>
  );
}
