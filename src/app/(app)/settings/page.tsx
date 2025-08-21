"use client";

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Settings as SettingsIcon, Palette, Bell, ShieldQuestion, FolderSync, Languages } from 'lucide-react'; 
import { ThemeSettings } from '@/components/settings/theme-setting';

export default function SettingsPage() {
  return (
    <div className="container mx-auto">
      <PageHeader
        title="Application Settings"
        description="Manage your preferences and application settings."
      />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card className="sticky top-20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-6 w-6 text-primary" /> Settings Menu
              </CardTitle>
              <CardDescription>Navigate to different settings sections.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <a href="#theme" className="flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-accent-foreground">
                <Palette className="h-5 w-5" />
                <span>Theme & Appearance</span>
              </a>
               <a href="#account" className="flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-accent-foreground">
                <ShieldQuestion className="h-5 w-5" />
                <span>Account & Security</span>
              </a>
               <a href="#notifications" className="flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-accent-foreground">
                <Bell className="h-5 w-5" />
                <span>Notifications</span>
              </a>
               <a href="#data" className="flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-accent-foreground">
                <FolderSync className="h-5 w-5" />
                <span>Data & Storage</span>
              </a>
               <a href="#language" className="flex items-center gap-3 rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-accent-foreground">
                <Languages className="h-5 w-5" />
                <span>Language & Region</span>
              </a>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
            <ThemeSettings />

            {/* Placeholder for Account & Security */}
            <Card className="shadow-xl" id="account">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3"><ShieldQuestion className="h-6 w-6 text-accent" /> Account & Security</CardTitle>
                    <CardDescription>Manage your account details and security settings. (Under Development)</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Future settings will include password changes, login management, and account deletion.</p>
                </CardContent>
            </Card>

            {/* Placeholder for Notifications */}
             <Card className="shadow-xl" id="notifications">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3"><Bell className="h-6 w-6 text-accent" /> Notifications</CardTitle>
                    <CardDescription>Control how you receive notifications. (Under Development)</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Future settings will include toggles for different notification types.</p>
                </CardContent>
            </Card>
             {/* Placeholder for Data & Storage */}
             <Card className="shadow-xl" id="data">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3"><FolderSync className="h-6 w-6 text-accent" /> Data & Storage</CardTitle>
                    <CardDescription>Manage your application data. (Under Development)</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Future settings will include options to export or clear your data.</p>
                </CardContent>
            </Card>
             {/* Placeholder for Language & Region */}
             <Card className="shadow-xl" id="language">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3"><Languages className="h-6 w-6 text-accent" /> Language & Region</CardTitle>
                    <CardDescription>Set your language and region. (Under Development)</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Future settings will include language selection options.</p>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
