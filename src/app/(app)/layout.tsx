
"use client"; // Required for hooks like useAuth and useRouter

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/contexts/auth-context';
import {
  Home,
  PawPrint,
  BookMarked,
  LifeBuoy,
  Sparkles,
  Syringe,
  FileText, // New icon for Symptom Diagnosis
  // UserCircle, Settings, Image as ImageIcon, // Moved to AuthButton
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { AppLogo } from '@/components/app-logo';
import { AuthButton } from '@/components/auth/auth-button';
import { Loader2 } from 'lucide-react';


export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, userProfile, loading } = useAuth();
  const router = useRouter();

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/pets', label: 'My Pets', icon: PawPrint },
    { href: '/breeds', label: 'Breed Directory', icon: BookMarked },
    { href: '/vaccinations', label: 'Vaccinations', icon: Syringe },
    { href: '/first-aid', label: 'First Aid Tips', icon: LifeBuoy },
    { href: '/ai-first-aid', label: 'AI Pet Tip', icon: Sparkles },
    { href: '/symptom-diagnosis', label: 'Symptom Checker', icon: FileText },
  ];

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (!loading && user && !userProfile?.role) {
      // User authenticated but no role, guide to role selection (login page handles this)
      router.push('/login');
    }
  }, [user, userProfile, loading, router]);

  if (loading || !user || !userProfile?.role) {
    // Show loading indicator or a minimal layout while auth state is being determined or role is missing
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
         <p className="ml-4 text-lg">Verifying access...</p>
      </div>
    );
  }
  
  // User is authenticated and has a role
  return (
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarHeader className="p-4">
          <AppLogo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton tooltip={item.label}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <AuthButton />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md md:px-6 lg:hidden">
          <Link href="/dashboard"><AppLogo iconOnly /></Link>
          <SidebarTrigger />
        </header>
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
