
"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { GoogleAuthProvider, signInWithPopup, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase/config';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLogo } from '@/components/app-logo';
import { PawPrint, UserCheck, ShieldCheck, Loader2 } from 'lucide-react';
import type { UserProfile } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const { user, userProfile, setUserProfileState, loading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'Pet Owner' | 'Vet' | ''>('');
  const [isSubmittingRole, setIsSubmittingRole] = useState(false);
  const [isLoading, setIsLoading] = useState(false);


  useEffect(() => {
    if (!authLoading && user) {
      if (userProfile?.role) {
        router.push('/dashboard');
      } else {
        setShowRoleSelection(true);
      }
    }
  }, [user, userProfile, authLoading, router]);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      // AuthProvider useEffect will handle profile fetching/creation and role check.
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);
      toast({
        title: "Sign-In Failed",
        description: error.message || "Could not sign in with Google. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSubmit = async () => {
    if (!user || !selectedRole) {
      toast({ title: "Error", description: "Please select a role.", variant: "destructive" });
      return;
    }
    setIsSubmittingRole(true);
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const updatedProfile: UserProfile = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        role: selectedRole,
      };
      await setDoc(userDocRef, { ...updatedProfile, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }, { merge: true });
      setUserProfileState(updatedProfile); 
      toast({ title: "Role Selected!", description: `Welcome, ${selectedRole}! Redirecting to dashboard...`});
      router.push('/dashboard');
    } catch (error: any) {
      console.error("Role Submission Error:", error);
      toast({
        title: "Role Update Failed",
        description: error.message || "Could not save your role. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmittingRole(false);
    }
  };

  if (authLoading || (!user && isLoading)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
        <Loader2 className="h-16 w-16 animate-spin text-primary mb-4" />
        <p className="text-xl text-foreground/80">Loading Pawsitive Steps...</p>
      </div>
    );
  }
  
  if (user && showRoleSelection) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="items-center text-center p-6">
            <AppLogo />
            <CardTitle className="text-2xl pt-4">Select Your Role</CardTitle>
            <CardDescription>Help us personalize your Pawsitive Steps experience.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div>
              <Label htmlFor="role-select" className="text-base font-medium">I am a...</Label>
              <Select value={selectedRole} onValueChange={(value: 'Pet Owner' | 'Vet') => setSelectedRole(value)}>
                <SelectTrigger id="role-select" className="w-full h-12 text-lg mt-2">
                  <SelectValue placeholder="Choose your role..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pet Owner" className="text-lg py-3">
                    <div className="flex items-center gap-2">
                      <PawPrint className="h-5 w-5 text-primary" /> Pet Owner
                    </div>
                  </SelectItem>
                  <SelectItem value="Vet" className="text-lg py-3">
                     <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-secondary" /> Veterinarian
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={handleRoleSubmit} 
              disabled={!selectedRole || isSubmittingRole} 
              className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isSubmittingRole ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <UserCheck className="mr-2 h-5 w-5" />
              )}
              Confirm Role & Continue
            </Button>
          </CardContent>
           <CardFooter className="text-center block p-6 pt-2">
            <p className="text-xs text-muted-foreground">This helps us tailor your experience. You can update your details later if needed.</p>
          </CardFooter>
        </Card>
      </div>
    );
  }


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="items-center text-center p-6">
          <AppLogo />
          <CardTitle className="text-3xl font-bold pt-6">Welcome to Pawsitive Steps!</CardTitle>
          <CardDescription className="text-md">Sign in to manage your pet's health and well-being.</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <Button 
            onClick={handleGoogleSignIn} 
            disabled={isLoading}
            variant="outline" 
            className="w-full h-12 text-lg border-primary/50 hover:bg-primary/10 flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <svg className="h-5 w-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 110.3 512 0 401.8 0 265.2 0 128.5 110.3 18.7 244 18.7c70.2 0 129.1 27.8 173.6 71.3l-66.2 62.6c-20.9-19.9-50.2-32.2-87.4-32.2-70.1 0-127.4 57.3-127.4 127.4s57.3 127.4 127.4 127.4c81.5 0 114.9-52.3 120.4-78.9H244v-80.8h236.2c2.6 13.1 4.2 27.4 4.2 42.2z"></path>
              </svg>
            )}
            Sign in with Google
          </Button>
        </CardContent>
        <CardFooter className="text-center block p-6 pt-2">
          <p className="text-xs text-muted-foreground">
            By signing in, you agree to our Terms of Service and Privacy Policy (placeholders).
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
