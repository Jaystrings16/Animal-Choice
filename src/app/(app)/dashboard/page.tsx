
"use client";

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PawPrint, BookMarked, LifeBuoy, Sparkles, Stethoscope, FileText, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/auth-context';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { userProfile, loading } = useAuth();

  if (loading || !userProfile) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="ml-4 text-lg">Loading dashboard...</p>
      </div>
    );
  }

  const isVet = userProfile.role === 'Vet';

  const petOwnerQuickLinks = [
    { title: 'My Pets', description: 'Manage your pets profiles and health records.', href: '/pets', icon: PawPrint, dataAiHint: "dog cat" },
    { title: 'Breed Directory', description: 'Explore different dog breeds.', href: '/breeds', icon: BookMarked, dataAiHint: "books library" },
    { title: 'First Aid Tips', description: 'Access essential first aid information.', href: '/first-aid', icon: LifeBuoy, dataAiHint: "medical emergency" },
    { title: 'AI Symptom Checker', description: 'Get AI-powered symptom insights.', href: '/symptom-diagnosis', icon: FileText, dataAiHint: "artificial intelligence" },
  ];

  const vetQuickLinks = [
    { title: 'Patient Management', description: 'View and manage patient pet profiles.', href: '/patients', icon: Stethoscope, dataAiHint: "medical stethoscope" }, // Placeholder - /patients page needs creation
    { title: 'Symptom Checker', description: 'Utilize AI for symptom analysis.', href: '/symptom-diagnosis', icon: FileText, dataAiHint: "artificial intelligence" },
    { title: 'Breed Directory', description: 'Reference various dog breeds.', href: '/breeds', icon: BookMarked, dataAiHint: "books library" },
    { title: 'First Aid Knowledge', description: 'Quick access to first aid protocols.', href: '/first-aid', icon: LifeBuoy, dataAiHint: "medical emergency" },
  ];

  const quickLinks = isVet ? vetQuickLinks : petOwnerQuickLinks;

  const welcomeTitle = isVet ? "Veterinarian Dashboard" : "Welcome to Pawsitive Steps!";
  const welcomeDescription = isVet ? "Access tools and information to assist in your practice." : "Your all-in-one pet health tracker.";
  const heroButtonText = isVet ? "View Patient List" : "Add Your First Pet";
  const heroButtonLink = isVet ? "/patients" : "/pets"; // /patients is a placeholder
  const HeroButtonIcon = isVet ? Users : PawPrint; // Renamed variable to avoid conflict with potential component
  const heroImageHint = isVet ? "veterinarian clinic" : "pet owner";
  const heroImageAlt = isVet ? "Veterinarian with a pet" : "Happy pet and owner";
  const heroParagraph = isVet 
    ? "Pawsitive Steps provides you with tools to manage patient records, leverage AI for diagnostics, and access critical information efficiently."
    : "Pawsitive Steps helps you keep track of your furry friend's health and well-being. Log treatments, upload photos, explore breeds, and get AI-powered first aid advice when you need it most.";


  return (
    <div className="container mx-auto">
      <PageHeader title={welcomeTitle} description={welcomeDescription} />
      
      <section className="mb-8">
        <Card className="bg-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">{isVet ? "Practice Tools" : "Get Started"}</CardTitle>
            <CardDescription>
              {isVet ? "Key features to support your veterinary services." : "Navigate through the app to manage your pet's health, discover breeds, and find helpful first aid tips."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center gap-6">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt={heroImageAlt}
              width={300} 
              height={200} 
              className="rounded-lg shadow-md"
              data-ai-hint={heroImageHint}
            />
            <div>
              <p className="mb-4 text-foreground/80">
                {heroParagraph}
              </p>
              <Link href={heroButtonLink} passHref>
                <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  {heroButtonText}
                  <HeroButtonIcon className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Quick Access</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => (
            <Link key={link.title} href={link.href} passHref>
              <Card className="h-full transform transition-all hover:scale-105 hover:shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-medium">{link.title}</CardTitle>
                  <link.icon className="h-6 w-6 text-accent" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
