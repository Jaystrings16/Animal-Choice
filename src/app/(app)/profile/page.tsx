
"use client";

import { PageHeader } from '@/components/page-header';
import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserCircle, Mail, ShieldCheck, PawPrint, Edit3, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {
  const { userProfile, loading } = useAuth();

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
          <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg border">
            <UserCircle className="h-6 w-6 text-muted-foreground" />
             <div>
                <p className="text-xs text-muted-foreground">User ID</p>
                <span className="text-foreground/90 font-medium break-all">{userProfile.uid}</span>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <Button variant="outline" disabled className="cursor-not-allowed">
              <Edit3 className="mr-2 h-4 w-4" /> Edit Profile (Coming Soon)
            </Button>
            <p className="text-sm text-muted-foreground mt-3">
              More profile customization options, including changing your role or display name, will be available in a future update.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
