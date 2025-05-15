
"use client";

import { useState, useEffect, useMemo } from 'react';
import { PageHeader } from '@/components/page-header';
import { TreatmentLogList } from '@/components/pets/treatment-log-list';
import { AddTreatmentRecordForm } from '@/components/pets/add-treatment-record-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { mockPets, mockHealthRecords } from '@/lib/mock-data';
import type { Pet, HealthRecord } from '@/types';
import { Syringe, Info, ListChecks, PlusCircle } from 'lucide-react';

const VACCINATION_KEYWORDS = ["vaccination", "shot", "booster", "rabies", "distemper", "fvrcp", "leukemia", "bordetella"];

export default function VaccinationsPage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [allHealthRecords, setAllHealthRecords] = useState<HealthRecord[]>([]);
  const [selectedPetId, setSelectedPetId] = useState<string | null>(null);
  const { toast } = useToast(); // Assuming useToast is available, if not, remove or implement

  useEffect(() => {
    setPets(mockPets);
    setAllHealthRecords(mockHealthRecords);
    if (mockPets.length > 0) {
      setSelectedPetId(mockPets[0].id); // Default to selecting the first pet
    }
  }, []);

  const selectedPet = useMemo(() => {
    return pets.find(p => p.id === selectedPetId) || null;
  }, [pets, selectedPetId]);

  const vaccinationRecords = useMemo(() => {
    if (!selectedPetId) return [];
    return allHealthRecords.filter(record => {
      if (record.petId !== selectedPetId) return false;
      const treatmentLower = record.treatment.toLowerCase();
      return VACCINATION_KEYWORDS.some(keyword => treatmentLower.includes(keyword));
    });
  }, [allHealthRecords, selectedPetId]);

  const handleRecordAdded = (newRecord: HealthRecord) => {
    setAllHealthRecords(prevRecords => [...prevRecords, newRecord]);
     // Toast is handled by AddTreatmentRecordForm
  };

  return (
    <div className="container mx-auto">
      <PageHeader
        title="Pet Vaccinations"
        description="Track and manage your pet's vaccination history."
      />

      <Alert variant="default" className="mb-6 bg-secondary/30 border-secondary/50">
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
              <CardDescription>Choose a pet to view their vaccination records.</CardDescription>
            </CardHeader>
            <CardContent>
              {pets.length > 0 ? (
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
                <p className="text-muted-foreground">No pets available. Please add a pet first.</p>
              )}
            </CardContent>
          </Card>
          
          {selectedPet && (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><PlusCircle /> Add Vaccination Record</CardTitle>
                 <CardDescription>Log a new vaccination for {selectedPet.name}.</CardDescription>
              </CardHeader>
              <CardContent>
                <AddTreatmentRecordForm petId={selectedPet.id} onRecordAdded={handleRecordAdded} />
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
                <CardDescription>Showing records that appear to be vaccinations.</CardDescription>
              </CardHeader>
              <CardContent>
                {vaccinationRecords.length > 0 ? (
                  <TreatmentLogList records={vaccinationRecords} />
                ) : (
                  <p className="text-muted-foreground py-4 text-center">No vaccination records found for {selectedPet.name}. You can add them using the form.</p>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-lg h-full flex items-center justify-center">
              <CardContent className="text-center">
                <Syringe className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground">Please select a pet to view their vaccination history.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

// Minimal useToast hook if not globally available or to avoid import issues
// In a real scenario, this would come from a shared hook.
const useToast = () => {
  return {
    toast: (options: { title: string; description?: string; variant?: "default" | "destructive" }) => {
      console.log("Toast:", options.title, options.description);
    }
  };
};
