
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface PetImageGalleryProps {
  images: { id: string; url: string; alt: string }[]; // Assuming images have an ID and alt text
  petName: string;
}

export function PetImageGallery({ images, petName }: PetImageGalleryProps) {
  if (!images || images.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{petName}'s Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No images uploaded for {petName} yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{petName}'s Gallery</CardTitle>
        <CardDescription>A collection of photos of {petName}.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full whitespace-nowrap rounded-md">
          <div className="flex space-x-4 p-4">
            {images.map((image, index) => (
              <div key={image.id} className="overflow-hidden rounded-md shadow-md shrink-0">
                <Image
                  src={image.url}
                  alt={image.alt || `Image ${index + 1} of ${petName}`}
                  width={200}
                  height={200}
                  className="aspect-square object-cover"
                  data-ai-hint="pet animal"
                />
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
