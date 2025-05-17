
"use client";

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, Info } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function PatientsPage() {
  const { userProfile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && userProfile && userProfile.role !== 'Vet') {
      // Redirect non-vet users away from this page
      router.push('/dashboard');
    }
  }, [userProfile, loading, router]);

  if (loading) {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <p className="text-lg">Loading patient information...</p>
      </div>
    );
  }

  if (userProfile?.role !== 'Vet') {
     return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <p className="text-lg text-destructive">Access Denied. This page is for veterinarians only.</p>
      </div>
    );
  }

  // TODO: Implement actual patient fetching and management logic here
  // For now, this is a placeholder page.

  return (
    <div className="container mx-auto">
      <PageHeader
        title="Patient Management"
        description="View and manage pet profiles for your assigned patients."
      />

      <Alert variant="default" className="mb-6 bg-primary/10 border-primary/30">
        <Info className="h-4 w-4 text-primary" />
        <AlertTitle className="font-semibold text-primary">Under Development</AlertTitle>
        <AlertDescription className="text-foreground/90">
          This section is currently under development. Future enhancements will allow veterinarians to:
          <ul className="list-disc list-inside mt-2 pl-4">
            <li>View a list of pet owners (patients) assigned to you.</li>
            <li>Access and review the profiles and health records of their pets.</li>
            <li>Add health records or notes to a patient's pet.</li>
            <li>Manage appointment reminders (once that feature is built).</li>
          </ul>
        </AlertDescription>
      </Alert>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="text-accent" /> Patient List (Coming Soon)
          </CardTitle>
          <CardDescription>
            A list of your patients and their pets will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[200px] flex items-center justify-center">
          <p className="text-muted-foreground">
            Patient management features are being developed. Please check back later!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
