
"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const { user, loading, userProfile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        if (userProfile?.role) {
          router.push('/dashboard');
        } else {
          // User logged in but no role, redirect to login to complete profile/role selection
          router.push('/login');
        }
      } else {
        router.push('/login');
      }
    }
  }, [user, userProfile, loading, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="ml-4 text-lg">Initializing Pawsitive Steps...</p>
    </div>
  );
}
