
"use client";

import { useState, useEffect, useCallback } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Stethoscope, Info, BellRing, CalendarDays, User, PawPrint, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SetReminderForm } from '@/components/patients/set-reminder-form';
import { getAppointmentRemindersByVetId } from '@/lib/firebase/firestore';
import type { AppointmentReminder } from '@/types';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
// TODO: Add deleteReminder function from firestore.ts if needed

export default function PatientsPage() {
  const { userProfile, loading: authLoading, user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [reminders, setReminders] = useState<AppointmentReminder[]>([]);
  const [isLoadingReminders, setIsLoadingReminders] = useState(false);

  const fetchReminders = useCallback(async () => {
    if (!user || userProfile?.role !== 'Vet') return;
    setIsLoadingReminders(true);
    try {
      const vetReminders = await getAppointmentRemindersByVetId(user.uid);
      setReminders(vetReminders);
    } catch (error) {
      console.error("Failed to fetch reminders:", error);
      toast({ title: "Error", description: "Could not load reminders.", variant: "destructive" });
    } finally {
      setIsLoadingReminders(false);
    }
  }, [user, userProfile?.role, toast]);

  useEffect(() => {
    if (!authLoading && userProfile && userProfile.role !== 'Vet') {
      router.push('/dashboard');
    } else if (user && userProfile?.role === 'Vet') {
      fetchReminders();
    }
  }, [userProfile, authLoading, router, user, fetchReminders]);

  const handleReminderSet = () => {
    fetchReminders(); // Refresh the list after a new reminder is set
  };

  // Placeholder for future delete functionality
  // const handleDeleteReminder = async (reminderId: string) => {
  //   try {
  //     // await deleteAppointmentReminder(reminderId); // Assuming this function exists in firestore.ts
  //     toast({ title: "Reminder Deleted", description: "The reminder has been removed." });
  //     fetchReminders();
  //   } catch (error) {
  //     console.error("Failed to delete reminder:", error);
  //     toast({ title: "Error", description: "Could not delete reminder.", variant: "destructive" });
  //   }
  // };


  if (authLoading || !userProfile) {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <p className="text-lg">Loading patient information...</p>
      </div>
    );
  }

  if (userProfile.role !== 'Vet') {
     return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <p className="text-lg text-destructive">Access Denied. This page is for veterinarians only.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <PageHeader
        title="Patient Management & Reminders"
        description="Manage patient interactions and set appointment reminders."
        actions={user && <SetReminderForm onReminderSet={handleReminderSet} />}
      />

      <Alert variant="default" className="mb-6 bg-primary/10 border-primary/30">
        <Info className="h-4 w-4 text-primary" />
        <AlertTitle className="font-semibold text-primary">Patient Management - Under Development</AlertTitle>
        <AlertDescription className="text-foreground/90">
          The full patient list and detailed profile views are currently under development. Future enhancements will include:
          <ul className="list-disc list-inside mt-2 pl-4">
            <li>Viewing a list of assigned pet owners (patients).</li>
            <li>Accessing and reviewing pet profiles and health records.</li>
            <li>Adding health records directly to a patient's pet.</li>
          </ul>
           For now, you can set reminders using Pet Owner User IDs.
        </AlertDescription>
      </Alert>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BellRing className="text-accent" /> Your Set Reminders
          </CardTitle>
          <CardDescription>
            A list of appointment reminders you have scheduled for pet owners.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[200px]">
          {isLoadingReminders ? (
            <p className="text-muted-foreground">Loading reminders...</p>
          ) : reminders.length > 0 ? (
            <div className="space-y-4">
              {reminders.map((reminder) => (
                <Card key={reminder.id} className="bg-background/70">
                  <CardHeader>
                    <CardTitle className="text-lg">{reminder.reminderTitle}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-sm">
                      <CalendarDays className="h-4 w-4"/> {format(parseISO(reminder.reminderDate), 'PPPp')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    <p className="text-sm flex items-center gap-1"><User className="h-4 w-4 text-muted-foreground"/> <strong>For:</strong> Pet Owner ID {reminder.petOwnerId}</p>
                    {reminder.petName && <p className="text-sm flex items-center gap-1"><PawPrint className="h-4 w-4 text-muted-foreground"/><strong>Pet:</strong> {reminder.petName} (ID: {reminder.petId})</p>}
                    {reminder.notes && <p className="text-sm"><strong>Notes:</strong> {reminder.notes}</p>}
                    <p className="text-sm capitalize"><strong>Status:</strong> <span className={`font-medium ${reminder.status === 'pending' ? 'text-yellow-600' : 'text-green-600'}`}>{reminder.status}</span></p>
                  </CardContent>
                  {/* Future actions for reminders
                  <CardFooter className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" disabled><Edit className="mr-2 h-3 w-3"/>Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteReminder(reminder.id)} disabled><Trash2 className="mr-2 h-3 w-3"/>Delete</Button>
                  </CardFooter>
                  */}
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              You haven't set any reminders yet. Click "Set New Reminder" to create one.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
