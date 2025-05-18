
"use client";

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings as SettingsIcon, Palette, Languages, Bell, ShieldQuestion } from 'lucide-react'; 

export default function SettingsPage() {
  return (
    <div className="container mx-auto">
      <PageHeader
        title="Application Settings"
        description="Manage your preferences and application settings."
      />

      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader className="p-6">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <SettingsIcon className="h-6 w-6 text-primary" /> Settings Overview
          </CardTitle>
          <CardDescription className="mt-1">
            This section is currently under development. Future settings may include:
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <div className="p-4 border rounded-lg bg-background/50 shadow-sm">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Palette className="h-5 w-5 text-accent" /> Theme & Appearance</h3>
            <p className="text-muted-foreground text-sm">
              Customize the look and feel of the application (e.g., dark mode, light mode, accent color adjustments).
            </p>
            <p className="text-xs text-primary font-medium mt-2 bg-primary/10 px-2 py-1 rounded-full inline-block">Status: Planned</p>
          </div>

          <div className="p-4 border rounded-lg bg-background/50 shadow-sm">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Bell className="h-5 w-5 text-accent" /> Notification Preferences</h3>
            <p className="text-muted-foreground text-sm">
              Manage how and when you receive notifications for reminders, messages, and other app events.
            </p>
            <p className="text-xs text-primary font-medium mt-2 bg-primary/10 px-2 py-1 rounded-full inline-block">Status: Planned</p>
          </div>

          <div className="p-4 border rounded-lg bg-background/50 shadow-sm">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Languages className="h-5 w-5 text-accent" /> Language & Region</h3>
            <p className="text-muted-foreground text-sm">
              Select your preferred language and regional settings for date and time formats.
            </p>
            <p className="text-xs text-primary font-medium mt-2 bg-primary/10 px-2 py-1 rounded-full inline-block">Status: Planned</p>
          </div>

           <div className="p-4 border rounded-lg bg-background/50 shadow-sm">
            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><ShieldQuestion className="h-5 w-5 text-accent" /> Account & Privacy</h3>
            <p className="text-muted-foreground text-sm">
              Manage your account details, change password (if applicable), or view privacy settings.
            </p>
            <p className="text-xs text-primary font-medium mt-2 bg-primary/10 px-2 py-1 rounded-full inline-block">Status: Planned</p>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              We're working hard to bring you more customization options. Check back soon!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
