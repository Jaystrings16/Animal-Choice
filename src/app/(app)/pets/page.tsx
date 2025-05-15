
"use client";

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/page-header';
import { AddPetForm } from '@/components/pets/add-pet-form';
import { PetCard } from '@/components/pets/pet-card';
import { TreatmentLogList } from '@/components/pets/treatment-log-list';
import { AddTreatmentRecordForm } from '@/components/pets/add-treatment-record-form';
import { PetImageUpload } from '@/components/pets/pet-image-upload';
import { PetImageGallery } from '@/components/pets/pet-image-gallery';
import { UpdatePetHealthForm } from '@/components/pets/update-pet-health-form'; // Added import
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { mockPets, mockHealthRecords } from '@/lib/mock-data';
import type { Pet, HealthRecord } from '@/types';
import { PawPrint, ChevronLeft, Edit3, Trash2, Camera, ListChecks } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

// Mock image type for gallery
interface PetGalleryImage {
  id: string;
  url: string;
  alt: string;
}

export default function PetsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>([]);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [editingPet, setEditingPet] = useState<Pet | null>(null); // State for the pet being edited
  const [petImages, setPetImages] = useState<Record<string, PetGalleryImage[]>>({}); // Pet ID -> images array
  const { toast } = useToast();

  useEffect(() => {
    setPets(mockPets);
    setHealthRecords(mockHealthRecords);
    const initialImages: Record<string, PetGalleryImage[]> = {};
    mockPets.forEach(pet => {
      if (pet.imageUrl) {
        initialImages[pet.id] = [{ id: `img-${pet.id}-initial`, url: pet.imageUrl, alt: `${pet.name} profile picture` }];
      } else {
         initialImages[pet.id] = [];
      }
    });
    setPetImages(initialImages);
  }, []);

  const handlePetAdded = (newPet: Pet) => {
    setPets((prevPets) => [...prevPets, newPet]);
    setPetImages(prev => ({ ...prev, [newPet.id]: [] }));
  };

  const handleRecordAdded = (newRecord: HealthRecord) => {
    setHealthRecords((prevRecords) => [...prevRecords, newRecord]);
  };
  
  const handleImageUploaded = (petId: string, imageUrl: string, file: File) => {
    const newImage: PetGalleryImage = {
      id: `img-${petId}-${Date.now()}`,
      url: imageUrl,
      alt: `${selectedPet?.name} - ${file.name}`,
    };
    setPetImages(prev => ({
      ...prev,
      [petId]: [...(prev[petId] || []), newImage],
    }));
  };

  const handleDeletePet = (petId: string) => {
    setPets(prev => prev.filter(p => p.id !== petId));
    setHealthRecords(prev => prev.filter(hr => hr.petId !== petId));
    const updatedImages = { ...petImages };
    delete updatedImages[petId];
    setPetImages(updatedImages);
    if (selectedPet?.id === petId) {
      setSelectedPet(null);
    }
    toast({ title: "Pet Deleted", description: "The pet and their records have been removed." });
  };

  const handlePetUpdated = (updatedPet: Pet) => {
    setPets(prevPets => prevPets.map(p => (p.id === updatedPet.id ? updatedPet : p)));
    if (selectedPet?.id === updatedPet.id) {
      setSelectedPet(updatedPet); // Update selectedPet if it was the one being edited
    }
    setEditingPet(null); // Close the dialog
    // Toast is handled within UpdatePetHealthForm
  };

  if (selectedPet && !editingPet) { // Ensure editingPet dialog isn't also trying to show
    const petSpecificRecords = healthRecords.filter(hr => hr.petId === selectedPet.id);
    const currentPetImages = petImages[selectedPet.id] || [];

    return (
      <div className="container mx-auto">
        <Button variant="outline" onClick={() => setSelectedPet(null)} className="mb-4">
          <ChevronLeft className="mr-2 h-4 w-4" /> Back to All Pets
        </Button>
        <PageHeader title={selectedPet.name} description={`${selectedPet.type} - ${selectedPet.age} years old`} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ListChecks /> Treatment Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <TreatmentLogList records={petSpecificRecords} />
                <AddTreatmentRecordForm petId={selectedPet.id} onRecordAdded={handleRecordAdded} />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card>
               <CardHeader>
                <CardTitle className="flex items-center gap-2"><Camera /> Pet Images</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <PetImageUpload petId={selectedPet.id} onImageUploaded={handleImageUploaded} />
                <Separator />
                <PetImageGallery images={currentPetImages} petName={selectedPet.name} />
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><PawPrint /> Pet Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                 <Button variant="outline" onClick={() => setEditingPet(selectedPet)}>
                    <Edit3 className="mr-2 h-4 w-4" /> Edit Pet Details
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete Pet
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete {selectedPet.name} and all associated health records and images.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeletePet(selectedPet.id)} className="bg-destructive hover:bg-destructive/90">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <PageHeader title="My Pets" description="Manage all your beloved pets in one place." actions={<AddPetForm onPetAdded={handlePetAdded} />} />
      {pets.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pets.map((pet) => (
            <PetCard 
              key={pet.id} 
              pet={pet} 
              onSelectPet={setSelectedPet}
              onEditPet={setEditingPet} // Updated to use setEditingPet
              onDeletePet={(petId) => {
                const petToDelete = pets.find(p => p.id === petId);
                if (petToDelete) {
                  if(confirm(`Are you sure you want to delete ${petToDelete.name}?`)) { // Consider replacing confirm with AlertDialog for consistency
                    handleDeletePet(petId);
                  }
                }
              }}
            />
          ))}
        </div>
      ) : (
        <Card className="text-center py-12">
          <CardHeader>
            <PawPrint className="mx-auto h-12 w-12 text-muted-foreground" />
            <CardTitle className="mt-4 text-xl font-semibold">No Pets Yet!</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Click "Add New Pet" to get started and keep track of your furry companions.
            </CardDescription>
            <div className="mt-6">
              <AddPetForm onPetAdded={handlePetAdded} />
            </div>
          </CardContent>
        </Card>
      )}
      {editingPet && (
        <UpdatePetHealthForm
          pet={editingPet}
          isOpen={!!editingPet}
          onOpenChange={(open) => { if (!open) setEditingPet(null); }}
          onPetUpdated={handlePetUpdated}
        />
      )}
    </div>
  );
}
