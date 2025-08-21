"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Palette, Moon, Sun, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";

// Mock theme colors - in a real app, these would come from a config
const themeColors = [
  { name: "Pawsitive Blue", variable: "--primary" },
  { name: "Gentle Green", variable: "--primary-green" },
  { name: "Warm Orange", variable: "--primary-orange" },
  { name: "Calm Purple", variable: "--primary-purple" },
];

export function ThemeSettings() {
    const { theme, setTheme } = useAuth();
    const isDarkMode = theme === 'dark';

    const handleThemeChange = (checked: boolean) => {
        setTheme(checked ? 'dark' : 'light');
    };

    const handleColorSelect = (colorName: string) => {
        // This function would call the theme context to update the primary color
         console.log(`${colorName} selected. Implement theme context to apply color.`);
    }

    const selectedColor = "Pawsitive Blue"; // This would come from theme context later

  return (
    <Card className="shadow-xl" id="theme">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Palette className="h-6 w-6 text-accent" /> Theme & Appearance
        </CardTitle>
        <CardDescription>
          Customize the look and feel of the application to your preference.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-lg border p-4 shadow-sm">
          <div>
            <Label htmlFor="dark-mode-switch" className="flex items-center gap-2 font-medium">
                {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                <span>Dark Mode</span>
            </Label>
            <p className="text-xs text-muted-foreground mt-1">
              {isDarkMode ? "Enjoy the soothing dark interface." : "Switch to the lighter interface."}
            </p>
          </div>
          <Switch
            id="dark-mode-switch"
            checked={isDarkMode}
            onCheckedChange={handleThemeChange}
            aria-label="Toggle dark mode"
          />
        </div>

        <div className="space-y-2">
            <Label className="font-medium">Accent Color (Coming Soon)</Label>
            <p className="text-xs text-muted-foreground mb-3">Choose an accent color for primary buttons and highlights.</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {themeColors.map((color) => (
                    <div key={color.name}>
                        <Button
                            variant="outline"
                            className="w-full h-16 flex flex-col items-center justify-center gap-1"
                            onClick={() => handleColorSelect(color.name)}
                            disabled // Disabled until functionality is added
                        >
                            <div className="h-6 w-10 rounded-md border bg-[var(--primary)]"></div>
                            <span className="text-xs">{color.name}</span>
                        </Button>
                        {selectedColor === color.name && (
                            <div className="flex items-center justify-center mt-1 text-primary text-xs">
                                <Check className="h-4 w-4 mr-1" />
                                <span>Selected</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
