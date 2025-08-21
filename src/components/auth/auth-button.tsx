
"use client";

import { useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { UserCircle, Settings, LogOut, Loader2, ShieldCheck, PawPrint, Key } from 'lucide-react'; 
export function AuthButton() {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/login'); // Redirect to login page after sign out
    } catch (error) {
      console.error("Sign Out Error:", error);
      // Handle error (e.g., show toast)
    }
  };

  if (loading) {
    return (
      <Button variant="ghost" className="flex h-12 w-full items-center justify-start gap-2 p-2" disabled>
        <Loader2 className="h-8 w-8 animate-spin" />
         <div className="text-left group-data-[collapsible=icon]:hidden">
          <p className="text-sm font-medium">Loading...</p>
        </div>
      </Button>
    );
  }

  if (!user || !userProfile) {
    // This case should ideally be handled by redirecting to /login
    // but as a fallback if user is null on an authenticated page for a moment.
    return (
       <Button variant="outline" onClick={() => router.push('/login')}>
        Sign In
      </Button>
    );
  }
  
  const getInitials = (name: string | null | undefined) => {
    if (!name) return "U";
    return name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-12 w-full items-center justify-start gap-2 p-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={userProfile.photoURL || undefined} alt={userProfile.displayName || "User Avatar"} data-ai-hint="person avatar" />
            <AvatarFallback>{getInitials(userProfile.displayName)}</AvatarFallback>
          </Avatar>
          <div className="text-left group-data-[collapsible=icon]:hidden">
            <p className="text-sm font-medium truncate max-w-[120px]">{userProfile.displayName || "User"}</p>
            <p className="text-xs text-muted-foreground truncate max-w-[120px]">{userProfile.email}</p>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-56">
        <DropdownMenuLabel className="flex flex-col">
          <span>{userProfile.displayName || "My Account"}</span>
          {userProfile.role && (
            <span className="text-xs font-normal text-muted-foreground flex items-center gap-1">
              {userProfile.role === "Vet" ? <ShieldCheck className="h-3 w-3 text-primary" /> : <PawPrint className="h-3 w-3 text-primary" />}
              {userProfile.role}
            </span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push('/profile')}> {/* Placeholder for profile page */}
          <UserCircle className="mr-2 h-4 w-4" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push('/settings')}> {/* Placeholder for settings page */}
          <Settings className="mr-2 h-4 w-4" />
          <span>Settings</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push('/login')}>
       < Key className="mr-2 h-4 w-4" />
          <span>Switch Role</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
