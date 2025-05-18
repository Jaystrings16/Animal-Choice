
"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { PageHeader } from '@/components/page-header';
import { TreatmentLogList } from '@/components/pets/treatment-log-list';
import { AddTreatmentRecordForm } from '@/components/pets/add-treatment-record-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { Pet, HealthRecord } from '@/types';
import { Syringe, Info, ListChecks, PlusCircle, Loader2, PawPrint } from 'lucide-react';
import { getPets as fbGetPets, getHealthRecords as fbGetHealthRecords, addHealthRecord as fbAddHealthRecord } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';


const VACCINATION_KEYWORDS = ["vaccination", "vaccine", "shot", "booster", "rabies", "distemper", "fvrcp", "leukemia", "bordetella", "parvo"];

export default function VaccinationsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [pets, setPets] = useState<Pet[]>([]);
  const [allHealthRecords, setAllHealthRecords] = useState<Record<string, HealthRecord[]>>({});
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);
  const [isLoadingPets, setIsLoadingPets] = useState(true);
  const [isLoadingRecords, setIsLoadingRecords] = useState(false);


  const fetchPets = useCallback(async () => {
    if (!user) return;
    setIsLoadingPets(true);
    try {
      const userPets = await fbGetPets(user.uid);
      setPets(userPets);
      if (userPets.length > 0 && !selectedPetId) {
        setSelectedPetId(userPets[0].id);
      }
    } catch (error) {
      console.error("Failed to fetch pets:", error);
      toast({ title: "Error", description: "Could not load pets.", variant: "destructive" });
    } finally {
      setIsLoadingPets(false);
    }
  }, [user, toast, selectedPetId]);

  useEffect(() => {
    fetchPets();
  }, [fetchPets]);


  const fetchHealthRecordsForPet = useCallback(async (petId: string) => {
    if (!user) return;
    setIsLoadingRecords(true);
    try {
      const records = await fbGetHealthRecords(petId);
      setAllHealthRecords(prev => ({ ...prev, [petId]: records }));
    } catch (error) {
      console.error("Failed to fetch health records:", error);
      toast({ title: "Error", description: `Could not load health records.`, variant: "destructive" });
    } finally {
      setIsLoadingRecords(false);
    }
  }, [user, toast]);

  useEffect(() => {
    if (selectedPetId && !allHealthRecords[selectedPetId]) {
      fetchHealthRecordsForPet(selectedPetId);
    }
  }, [selectedPetId, allHealthRecords, fetchHealthRecordsForPet]);


  const selectedPet = useMemo(() => {
    return pets.find(p => p.id === selectedPetId) || null;
  }, [pets, selectedPetId]);

  const vaccinationRecords = useMemo(() => {
    if (!selectedPetId || !allHealthRecords[selectedPetId]) return [];
    return allHealthRecords[selectedPetId].filter(record => {
      const treatmentLower = record.treatment.toLowerCase();
      return VACCINATION_KEYWORDS.some(keyword => treatmentLower.includes(keyword));
    });
  }, [allHealthRecords, selectedPetId]);

  const handleRecordAdded = async (petId: string, newRecordData: Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>) => {
    if (!user) return;
    try {
      const addedRecord = await fbAddHealthRecord(user.uid, petId, newRecordData);
      setAllHealthRecords(prev => ({
        ...prev,
        [petId]: [addedRecord, ...(prev[petId] || [])]
      }));
      toast({ title: "Record Added!", description: `Vaccination record for ${newRecordData.treatment} added to ${selectedPet?.name}.` });
    } catch (error) {
      console.error("Failed to add health record:", error);
      toast({ title: "Error", description: "Could not add vaccination record. Please try again.", variant: "destructive" });
    }
  };

  if (isLoadingPets && pets.length === 0) {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading pet data...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <PageHeader
        title="Pet Vaccinations"
        description="Track and manage your pet's vaccination history."
      />

      <Alert variant="default" className="mb-6 bg-secondary/20 border-secondary/40 shadow-sm">
        <Info className="h-4 w-4 text-secondary-foreground/80" />
        <AlertTitle className="text-secondary-foreground/90">Important Reminder</AlertTitle>
        <AlertDescription className="text-secondary-foreground/70">
          This tool helps you keep track of vaccinations. Always consult your veterinarian for official records and health advice.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1 space-y-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Select Pet</CardTitle>
              <CardDescription>Choose a pet to view or add vaccination records.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoadingPets && pets.length === 0 ? (
                <Skeleton className="h-10 w-full" />
              ) : pets.length > 0 ? (
                <Select
                  value={selectedPetId || ""}
                  onValueChange={(value) => setSelectedPetId(value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a pet" />
                  </SelectTrigger>
                  <SelectContent>
                    {pets.map(pet => (
                      <SelectItem key={pet.id} value={pet.id}>
                        {pet.name} ({pet.type})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-muted-foreground text-sm">No pets found. Add a pet on the "My Pets" page first.</p>
              )}
            </CardContent>
          </Card>
          
          {selectedPet && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><PlusCircle /> Add Vaccination</CardTitle>
                 <CardDescription>Log a new vaccination for {selectedPet.name}.</CardDescription>
              </CardHeader>
              <CardContent>
                <AddTreatmentRecordForm 
                  petId={selectedPet.id} 
                  onRecordAdded={(data) => handleRecordAdded(selectedPet.id, data)} 
                />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="md:col-span-2">
          {selectedPet ? (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Syringe className="text-accent" /> Vaccination History for {selectedPet.name}
                </CardTitle>
                <CardDescription>Showing records that appear to be vaccinations based on keywords.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingRecords && <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
                {!isLoadingRecords && vaccinationRecords.length > 0 ? (
                  <TreatmentLogList records={vaccinationRecords} />
                ) : !isLoadingRecords && (
                  <div className="text-center py-8 text-muted-foreground">
                    <ListChecks className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p className="text-lg">No vaccination records found for {selectedPet.name}.</p>
                    <p className="text-sm">You can add them using the form on the left.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-lg h-full flex flex-col items-center justify-center min-h-[300px]">
              <CardContent className="text-center">
                <PawPrint className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
                <p className="text-xl text-muted-foreground">Please select a pet.</p>
                <p className="text-sm text-muted-foreground">Once selected, their vaccination history will appear here.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
