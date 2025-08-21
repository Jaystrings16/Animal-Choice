"use client";

import { useState, useEffect, useCallback } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, Info, Loader2, BellRing, PawPrint, FileText } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { getAppointmentRemindersForPetOwnerId } from '@/lib/firebase/firestore';
import type { AppointmentReminder } from '@/types';
import { format, parseISO } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function MyAppointmentsPage() {
  const { user, userProfile, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const [appointments, setAppointments] = useState<AppointmentReminder[]>([]);
  const [isLoadingAppointments, setIsLoadingAppointments] = useState(true);

  const fetchAppointments = useCallback(async () => {
    if (!user) return;
    setIsLoadingAppointments(true);
    try {
      const userAppointments = await getAppointmentRemindersForPetOwnerId(user.uid);
      setAppointments(userAppointments);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
      toast({ title: "Error", description: "Could not load your appointments.", variant: "destructive" });
    } finally {
      setIsLoadingAppointments(false);
    }
  }, [user, toast]);

  useEffect(() => {
    if (user) fetchAppointments();
  }, [user, fetchAppointments]);

  if (authLoading || !userProfile) {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading appointments...</p>
      </div>
    );
  }

  if (userProfile.role !== 'Pet Owner') {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Alert variant="destructive">
          <Info className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>This page is for Pet Owners.</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <PageHeader
        title="My Appointments & Reminders"
        description="View upcoming appointments and reminders set by your veterinarian."
      />

      <Alert variant="default" className="mb-6 bg-secondary/20 border-secondary/40 shadow-sm">
        <Info className="h-4 w-4 text-secondary-foreground/80" />
        <AlertTitle className="text-secondary-foreground/90">Please Note</AlertTitle>
        <AlertDescription className="text-secondary-foreground/70">
          These are reminders scheduled by your vet. Please contact your vet clinic directly if you need to reschedule or have questions.
        </AlertDescription>
      </Alert>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BellRing className="text-accent" /> Upcoming Reminders
          </CardTitle>
          <CardDescription>
            Here are the appointments and reminders scheduled for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[200px] p-6">
          {isLoadingAppointments ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-3 text-muted-foreground">Loading your reminders...</p>
            </div>
          ) : appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <Card key={appointment.id} className="bg-background/70 shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{appointment.reminderTitle}</CardTitle>
                    {appointment.reminderDate && (
                      <CardDescription className="flex items-center gap-1 text-sm pt-1">
                        <CalendarDays className="h-4 w-4" /> {format(parseISO(appointment.reminderDate), 'PPPp')}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-1 text-sm pt-0 pb-3">
                    {appointment.petName && (
                      <p className="flex items-center gap-1">
                        <PawPrint className="h-4 w-4 text-muted-foreground" />
                        <strong>For Pet:</strong> {appointment.petName} {appointment.petId ? `(ID: ${appointment.petId})` : ''}
                      </p>
                    )}
                    {appointment.notes && (
                      <p className="flex items-center gap-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <strong>Notes from Vet:</strong> {appointment.notes}
                      </p>
                    )}
                    <p className="capitalize">
                      <strong>Status:</strong> <span className={`font-medium ${appointment.status === 'pending' ? 'text-yellow-600' : 'text-green-600'}`}>{appointment.status}</span>
                    </p>
                    <p className="text-xs text-muted-foreground pt-1">Vet ID: {appointment.vetId}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <BellRing className="mx-auto h-16 w-16 mb-4 opacity-40" />
              <p className="text-lg">You have no upcoming appointments or reminders scheduled by your vet.</p>
              <p className="text-sm">If you expect one, please check with your vet clinic.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
