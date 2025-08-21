"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserCircle, Mail, ShieldCheck, PawPrint, Edit3, Loader2, Copy, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { EditProfileForm } from '@/components/profile/edit-profile-form';
import type { UserProfile } from '@/types';
import { updateUserProfile } from '@/lib/firebase/firestore';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { userProfile, setUserProfileState, loading } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  if (loading || !userProfile) {
    return (
      <div className="container mx-auto flex justify-center items-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading profile...</p>
      </div>
    );
  }

  const getInitials = (name: string | null | undefined) => {
    if (!name) return "U";
    return name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
  }

  const handleCopyId = () => {
    if (!userProfile?.uid) return;
    navigator.clipboard.writeText(userProfile.uid);
    toast({
      title: "Copied to Clipboard!",
      description: "The User ID has been copied.",
    });
  };

  const handleProfileUpdated = async (updatedData: Partial<UserProfile>) => {
    if (!userProfile) return;
    try {
      await updateUserProfile(userProfile.uid, updatedData);
      const newProfile = { ...userProfile, ...updatedData };
      setUserProfileState(newProfile);
      toast({
        title: "Profile Updated!",
        description: "Your profile details have been saved.",
      });
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast({
        title: "Update Failed",
        description: "Could not save your profile changes. Please try again.",
        variant: "destructive",
      });
    }
  };


  return (
    <div className="container mx-auto">
      <PageHeader
        title="My Profile"
        description="View and manage your account details."
      />

      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader className="text-center p-6">
          <Avatar className="h-28 w-28 mx-auto mb-4 border-4 border-primary/50 shadow-md">
            <AvatarImage 
              src={userProfile.photoURL || 'https://placehold.co/112x112.png'} 
              alt={userProfile.displayName || "User Avatar"} 
              data-ai-hint="person avatar" />
            <AvatarFallback className="text-4xl">{getInitials(userProfile.displayName)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl">{userProfile.displayName || 'User'}</CardTitle>
          <CardDescription className="flex items-center justify-center gap-2 text-md mt-1">
            {userProfile.role === 'Vet' ? <ShieldCheck className="h-5 w-5 text-accent" /> : <PawPrint className="h-5 w-5 text-accent" />}
            {userProfile.role || 'N/A'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-6">
          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg border">
            <Mail className="h-6 w-6 text-muted-foreground" />
            <div>
                <p className="text-xs text-muted-foreground">Email Address</p>
                <span className="text-foreground/90 font-medium">{userProfile.email || 'No email provided'}</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 p-4 bg-muted/50 rounded-lg border">
             <div className="flex items-center gap-3 overflow-hidden">
                <UserCircle className="h-6 w-6 text-muted-foreground flex-shrink-0" />
                 <div className="overflow-hidden">
                    <p className="text-xs text-muted-foreground">User ID</p>
                    <span className="text-foreground/90 font-medium break-all">{userProfile.uid}</span>
                </div>
             </div>
             <Button variant="ghost" size="icon" onClick={handleCopyId} aria-label="Copy User ID">
                <Copy className="h-4 w-4" />
             </Button>
          </div>
          
          <div className="mt-8 text-center flex items-center justify-center gap-4">
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
            </Button>
            <Button variant="outline" onClick={() => router.push('/login')}>
              <Key className="mr-2 h-4 w-4" /> Switch Role
            </Button>
          </div>
           <p className="text-sm text-muted-foreground mt-3 text-center">
              You can update your display name and photo URL.
            </p>
        </CardContent>
      </Card>
      
      {isEditing && userProfile && (
        <EditProfileForm
          userProfile={userProfile}
          isOpen={isEditing}
          onOpenChange={setIsEditing}
          onProfileUpdated={handleProfileUpdated}
        />
      )}
    </div>
  );
}
