
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PawPrint, BookMarked, LifeBuoy, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function DashboardPage() {
  const quickLinks = [
    { title: 'My Pets', description: 'Manage your pets profiles and health records.', href: '/pets', icon: PawPrint, dataAiHint: "dog cat" },
    { title: 'Breed Directory', description: 'Explore different dog breeds.', href: '/breeds', icon: BookMarked, dataAiHint: "books library" },
    { title: 'First Aid Tips', description: 'Access essential first aid information.', href: '/first-aid', icon: LifeBuoy, dataAiHint: "medical emergency" },
    { title: 'AI First Aid', description: 'Get personalized AI-powered first aid advice.', href: '/ai-first-aid', icon: Sparkles, dataAiHint: "artificial intelligence" },
  ];

  return (
    <div className="container mx-auto">
      <PageHeader title="Welcome to Pawsitive Steps!" description="Your all-in-one pet health tracker." />
      
      <section className="mb-8">
        <Card className="bg-primary/10 border-primary/30">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Get Started</CardTitle>
            <CardDescription>
              Navigate through the app to manage your pet's health, discover breeds, and find helpful first aid tips.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col md:flex-row items-center gap-6">
            <Image 
              src="https://placehold.co/600x400.png" 
              alt="Happy pet and owner" 
              width={300} 
              height={200} 
              className="rounded-lg shadow-md"
              data-ai-hint="pet owner" 
            />
            <div>
              <p className="mb-4 text-foreground/80">
                Pawsitive Steps helps you keep track of your furry friend's health and well-being. 
                Log treatments, upload photos, explore breeds, and get AI-powered first aid advice when you need it most.
              </p>
              <Link href="/pets" passHref>
                <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Add Your First Pet
                  <PawPrint className="ml-2 h-4 w-4" />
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
