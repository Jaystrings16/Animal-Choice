
"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { PageHeader } from '@/components/page-header';
import { AddPetForm } from '@/components/pets/add-pet-form';
import { PetCard } from '@/components/pets/pet-card';
import { TreatmentLogList } from '@/components/pets/treatment-log-list';
import { AddTreatmentRecordForm } from '@/components/pets/add-treatment-record-form';
import { PetImageUpload } from '@/components/pets/pet-image-upload'; // Image upload can be enhanced later with Firebase Storage
import { PetImageGallery } from '@/components/pets/pet-image-gallery';
import { UpdatePetHealthForm } from '@/components/pets/update-pet-health-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import type { Pet, HealthRecord } from '@/types';
import { PawPrint, ChevronLeft, Edit3, Trash2, Camera, ListChecks, Search, Loader2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { addPet as fbAddPet, getPets as fbGetPets, deletePet as fbDeletePet, updatePet as fbUpdatePet, addHealthRecord as fbAddHealthRecord, getHealthRecords as fbGetHealthRecords, deleteHealthRecord as fbDeleteHealthRecord } from '@/lib/firebase/firestore';

interface PetGalleryImage {
  id: string;
  url: string;
  alt: string;
}

export default function PetsPage() {
  const { user } = useAuth();
  const { toast } = useToast();

  const [pets, setPets] = useState<Pet[]>([]);
  const [healthRecords, setHealthRecords] = useState<Record<string, HealthRecord[]>>({}); // petId -> records[]
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);
  const [petImages, setPetImages] = useState<Record<string, PetGalleryImage[]>>({}); // Placeholder for images
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoadingPets, setIsLoadingPets] = useState(true);
  const [isLoadingRecords, setIsLoadingRecords] = useState(false);

  const fetchPets = useCallback(async () => {
    if (!user) return;
    setIsLoadingPets(true);
    try {
      const userPets = await fbGetPets(user.uid);
      setPets(userPets);
      // Initialize images (can be expanded with Firebase Storage later)
      const initialImages: Record<string, PetGalleryImage[]> = {};
      userPets.forEach(pet => {
        if (pet.imageUrl) {
          initialImages[pet.id] = [{ id: `img-${pet.id}-initial`, url: pet.imageUrl, alt: `${pet.name} profile picture` }];
        } else {
           initialImages[pet.id] = [];
        }
      });
      setPetImages(initialImages);
    } catch (error) {
      console.error("Failed to fetch pets:", error);
      toast({ title: "Error", description: "Could not load your pets. Please try again.", variant: "destructive" });
    } finally {
      setIsLoadingPets(false);
    }
  }, [user, toast]);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);

  const fetchHealthRecordsForPet = useCallback(async (petId: string) => {
    if (!user) return;
    setIsLoadingRecords(true);
    try {
      const records = await fbGetHealthRecords(petId);
      setHealthRecords(prev => ({ ...prev, [petId]: records }));
    } catch (error) {
      console.error("Failed to fetch health records:", error);
      toast({ title: "Error", description: `Could not load health records for ${selectedPet?.name}.`, variant: "destructive" });
    } finally {
      setIsLoadingRecords(false);
    }
  }, [user, toast, selectedPet?.name]);


  useEffect(() => {
    if (selectedPet && !healthRecords[selectedPet.id]) {
      fetchHealthRecordsForPet(selectedPet.id);
    }
  }, [selectedPet, healthRecords, fetchHealthRecordsForPet]);


  const handlePetAdded = async (newPetData: Omit<Pet, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    if (!user) return;
    try {
      const addedPet = await fbAddPet(user.uid, newPetData);
      setPets((prevPets) => [addedPet, ...prevPets]); // Add to start for immediate visibility
      setPetImages(prev => ({ ...prev, [addedPet.id]: newPetData.imageUrl ? [{id: `img-${addedPet.id}-initial`, url: newPetData.imageUrl, alt: `${newPetData.name} profile picture`}] : [] }));
      toast({ title: "Pet Added!", description: `${addedPet.name} has been added.` });
    } catch (error) {
      console.error("Failed to add pet:", error);
      toast({ title: "Error", description: "Could not add pet. Please try again.", variant: "destructive" });
    }
  };

  const handleRecordAdded = async (petId: string, newRecordData: Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>) => {
    if (!user) return;
    try {
      const addedRecord = await fbAddHealthRecord(user.uid, petId, newRecordData);
      setHealthRecords(prev => ({
        ...prev,
        [petId]: [addedRecord, ...(prev[petId] || [])]
      }));
      toast({ title: "Record Added!", description: `Health record for ${newRecordData.treatment} added.` });
    } catch (error) {
      console.error("Failed to add health record:", error);
      toast({ title: "Error", description: "Could not add health record. Please try again.", variant: "destructive" });
    }
  };
  
  const handleImageUploaded = (petId: string, imageUrl: string, file: File) => {
    // This is local state update. For Firestore, you'd upload to Storage and save URL to Pet doc.
    const newImage: PetGalleryImage = {
      id: `img-${petId}-${Date.now()}`,
      url: imageUrl,
      alt: `${selectedPet?.name} - ${file.name}`,
    };
    setPetImages(prev => ({
      ...prev,
      [petId]: [...(prev[petId] || []), newImage],
    }));
    // Potentially update pet.imageUrl if it's the main profile pic
    if (selectedPet && selectedPet.id === petId && (!selectedPet.imageUrl || petImages[petId].length === 0)) {
        handlePetUpdated({...selectedPet, imageUrl: imageUrl});
    }
  };

  const handleDeletePet = async (petId: string) => {
    try {
      await fbDeletePet(petId);
      // Also delete associated health records (client-side or use Firebase Functions for atomicity)
      const recordsToDelete = healthRecords[petId] || [];
      for (const record of recordsToDelete) {
        await fbDeleteHealthRecord(record.id);
      }

      setPets(prev => prev.filter(p => p.id !== petId));
      setHealthRecords(prev => {
        const updated = { ...prev };
        delete updated[petId];
        return updated;
      });
      const updatedImages = { ...petImages };
      delete updatedImages[petId];
      setPetImages(updatedImages);

      if (selectedPet?.id === petId) {
        setSelectedPet(null);
      }
      toast({ title: "Pet Deleted", description: "The pet and their records have been removed." });
    } catch (error) {
      console.error("Failed to delete pet:", error);
      toast({ title: "Error", description: "Could not delete pet. Please try again.", variant: "destructive" });
    }
  };

  const handlePetUpdated = async (updatedPetData: Pet) => {
     try {
      const { id, userId, createdAt, updatedAt, ...dataToUpdate } = updatedPetData; // Exclude fields not directly updatable or managed by server
      await fbUpdatePet(id, dataToUpdate); // Pass only updatable fields
      setPets(prevPets => prevPets.map(p => (p.id === id ? updatedPetData : p)));
      if (selectedPet?.id === id) {
        setSelectedPet(updatedPetData);
      }
      setEditingPet(null); 
      toast({ title: "Pet Updated!", description: `${updatedPetData.name}'s details have been updated.` });
    } catch (error) {
      console.error("Failed to update pet:", error);
      toast({ title: "Error", description: "Could not update pet. Please try again.", variant: "destructive" });
    }
  };

  const filteredPets = useMemo(() => {
    if (!searchTerm) return pets;
    return pets.filter(pet =>
      pet.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [pets, searchTerm]);

  if (isLoadingPets && !user) { // Initial load before user is confirmed
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading pets...</p>
      </div>
    );
  }


  if (selectedPet && !editingPet) {
    const petSpecificRecords = healthRecords[selectedPet.id] || [];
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
                {isLoadingRecords && <div className="flex justify-center p-4"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                {!isLoadingRecords && <TreatmentLogList records={petSpecificRecords} />}
                <AddTreatmentRecordForm 
                    petId={selectedPet.id} 
                    onRecordAdded={(data) => handleRecordAdded(selectedPet.id, data)} 
                />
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
      <PageHeader 
        title="My Pets" 
        description="Manage all your beloved pets in one place." 
        actions={
          <div className="flex gap-2 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name..."
                className="w-full pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {user && <AddPetForm onPetAdded={handlePetAdded} />}
          </div>
        } 
      />
      {isLoadingPets && (
          <div className="flex justify-center items-center min-h-[200px]">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="ml-3 text-lg">Loading your pets...</p>
          </div>
      )}
      {!isLoadingPets && filteredPets.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredPets.map((pet) => (
            <PetCard 
              key={pet.id} 
              pet={pet} 
              onSelectPet={setSelectedPet}
              onEditPet={setEditingPet}
              onDeletePet={handleDeletePet} // AlertDialog is now within PetCard or use a shared state for it
            />
          ))}
        </div>
      )}
      {!isLoadingPets && filteredPets.length === 0 && (
         <Card className="text-center py-12">
          <CardHeader>
            {searchTerm ? <Search className="mx-auto h-12 w-12 text-muted-foreground" /> : <PawPrint className="mx-auto h-12 w-12 text-muted-foreground" />}
            <CardTitle className="mt-4 text-xl font-semibold">
              {searchTerm ? "No Pets Found" : "No Pets Yet!"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              {searchTerm 
                ? `No pets match your search for "${searchTerm}". Try a different name or clear the search.`
                : 'Click "Add New Pet" to get started and keep track of your furry companions.'}
            </CardDescription>
            {!searchTerm && user && (
              <div className="mt-6">
                <AddPetForm onPetAdded={handlePetAdded} />
              </div>
            )}
          </CardContent>
        </Card>
      )}
      {editingPet && user && ( // Ensure user exists before rendering form that might need user.uid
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
