
"use client";

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings as SettingsIcon, Palette, Languages, Bell } from 'lucide-react'; // Renamed to avoid conflict

export default function SettingsPage() {
  return (
    <div className="container mx-auto">
      <PageHeader
        title="Application Settings"
        description="Manage your preferences and application settings."
      />

      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <SettingsIcon className="h-6 w-6 text-primary" /> Settings Overview
          </CardTitle>
          <CardDescription>
            This section is currently under development. Future settings may include:
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 border rounded-lg bg-background/50">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Palette className="h-5 w-5 text-accent" /> Theme & Appearance</h3>
            <p className="text-muted-foreground">
              Customize the look and feel of the application (e.g., dark mode, light mode).
            </p>
            <p className="text-sm text-primary font-medium mt-2">Status: Planned</p>
          </div>

          <div className="p-4 border rounded-lg bg-background/50">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Bell className="h-5 w-5 text-accent" /> Notification Preferences</h3>
            <p className="text-muted-foreground">
              Manage how and when you receive notifications from the app.
            </p>
            <p className="text-sm text-primary font-medium mt-2">Status: Planned</p>
          </div>

          <div className="p-4 border rounded-lg bg-background/50">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Languages className="h-5 w-5 text-accent" /> Language & Region</h3>
            <p className="text-muted-foreground">
              Select your preferred language and regional settings.
            </p>
            <p className="text-sm text-primary font-medium mt-2">Status: Planned</p>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              We're working hard to bring you more customization options. Check back soon!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
