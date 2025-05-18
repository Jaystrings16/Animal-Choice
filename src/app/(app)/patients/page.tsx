
"use client";

import { useState, useEffect, useCallback } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Stethoscope, Info, BellRing, CalendarDays, User, PawPrint, Edit, Trash2, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SetReminderForm } from '@/components/patients/set-reminder-form';
import { getAppointmentRemindersByVetId } from '@/lib/firebase/firestore';
import type { AppointmentReminder } from '@/types';
import { format, parseISO } from 'date-fns';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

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
    fetchReminders(); 
  };

  if (authLoading || !userProfile) {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading patient information...</p>
      </div>
    );
  }

  if (userProfile.role !== 'Vet') {
     return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Alert variant="destructive" className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>This page is for veterinarians only.</AlertDescription>
        </Alert>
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

      <Alert variant="default" className="mb-6 bg-primary/10 border-primary/30 shadow-sm">
        <Info className="h-4 w-4 text-primary" />
        <AlertTitle className="font-semibold text-primary">Patient Management - Under Development</AlertTitle>
        <AlertDescription className="text-foreground/90">
          The full patient list and detailed profile views are currently under development. Future enhancements will include:
          <ul className="list-disc list-inside mt-2 pl-4 text-sm">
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
        <CardContent className="min-h-[200px] p-6">
          {isLoadingReminders ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-3 text-muted-foreground">Loading reminders...</p>
            </div>
          ) : reminders.length > 0 ? (
            <div className="space-y-4">
              {reminders.map((reminder) => (
                <Card key={reminder.id} className="bg-background/70 shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{reminder.reminderTitle}</CardTitle>
                    <CardDescription className="flex items-center gap-1 text-sm pt-1">
                      <CalendarDays className="h-4 w-4"/> {format(parseISO(reminder.reminderDate), 'PPPp')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-1 text-sm pt-0 pb-3">
                    <p className="flex items-center gap-1"><User className="h-4 w-4 text-muted-foreground"/> <strong>For:</strong> Pet Owner ID {reminder.petOwnerId}</p>
                    {reminder.petName && <p className="flex items-center gap-1"><PawPrint className="h-4 w-4 text-muted-foreground"/><strong>Pet:</strong> {reminder.petName} (ID: {reminder.petId || 'N/A'})</p>}
                    {reminder.notes && <p><strong>Notes:</strong> {reminder.notes}</p>}
                    <p className="capitalize"><strong>Status:</strong> <span className={`font-medium ${reminder.status === 'pending' ? 'text-yellow-600' : 'text-green-600'}`}>{reminder.status}</span></p>
                  </CardContent>
                  {/* 
                  <CardFooter className="flex justify-end gap-2 pt-3 border-t">
                    <Button variant="outline" size="sm" disabled><Edit className="mr-2 h-3 w-3"/>Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteReminder(reminder.id)} disabled><Trash2 className="mr-2 h-3 w-3"/>Delete</Button>
                  </CardFooter>
                  */}
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
                <BellRing className="mx-auto h-16 w-16 mb-4 opacity-40" />
              <p className="text-lg">
                You haven't set any reminders yet.
              </p>
              <p className="text-sm">Click "Set New Reminder" to create one.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
