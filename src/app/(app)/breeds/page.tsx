
"use client";

import { useState, useEffect, useMemo } from 'react';
import { PageHeader } from '@/components/page-header';
import { BreedCard } from '@/components/breeds/breed-card';
import { Input } from '@/components/ui/input';
import { mockDogBreeds } from '@/lib/mock-data';
import type { DogBreed } from '@/types';
import { Search } from 'lucide-react';

export default function BreedsPage() {
  const [breeds, setBreeds] = useState<DogBreed[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Simulate fetching data
    setBreeds(mockDogBreeds);
  }, []);

  const filteredBreeds = useMemo(() => {
    if (!searchTerm) return breeds;
    return breeds.filter(breed =>
      breed.breedName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      breed.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (breed.temperament && breed.temperament.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [breeds, searchTerm]);

  return (
    <div className="container mx-auto">
      <PageHeader title="Dog Breed Directory" description="Explore various dog breeds and their characteristics." />
      
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search breeds by name, characteristic, or temperament..."
          className="w-full pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredBreeds.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBreeds.map((breed) => (
            <BreedCard key={breed.id} breed={breed} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground">No breeds found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}
