"use client";

import { PawPrint } from 'lucide-react';
import type { HTMLAttributes } from 'react';

interface AppLogoProps extends HTMLAttributes<HTMLDivElement> {
  iconOnly?: boolean;
}

export function AppLogo({ iconOnly = false, ...props }: AppLogoProps) {
  return (
    <div className="flex items-center gap-2" {...props}>
      <PawPrint className="h-8 w-8 text-primary" />
      {!iconOnly && (
        <span className="text-xl font-bold text-foreground">
          Pawsitive Steps
        </span>
      )}
    </div>
  );
}
