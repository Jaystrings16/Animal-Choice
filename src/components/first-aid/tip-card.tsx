
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { FirstAidTip } from '@/types';
import { AlertTriangle, ChevronDown } from 'lucide-react';

interface TipCardProps {
  tip: FirstAidTip;
}

export function TipCard({ tip }: TipCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg">
      {tip.imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={tip.imageUrl}
            alt={tip.title}
            layout="fill"
            objectFit="cover"
            data-ai-hint={`${tip.category.toLowerCase()} first aid`}
          />
        </div>
      )}
      <CardHeader className="p-4">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-semibold text-primary flex items-center gap-2">
             <AlertTriangle className="h-5 w-5 text-destructive" /> {tip.title}
          </CardTitle>
          <Badge variant="outline" className="text-sm bg-secondary text-secondary-foreground">{tip.category}</Badge>
        </div>
        <CardDescription className="text-sm text-foreground/80 pt-1">{tip.description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="steps">
            <AccordionTrigger className="text-base font-medium hover:no-underline">
              View Steps
              {/* Lucide ChevronDown is already part of AccordionTrigger */}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-decimal space-y-2 pl-5 text-foreground/90">
                {tip.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}

// Simplified Card for when not using Accordion for steps
export function SimpleTipCard({ tip }: TipCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg">
      <CardHeader className="p-4">
         <div className="flex justify-between items-start">
          <CardTitle className="text-xl font-semibold text-primary flex items-center gap-2">
             <AlertTriangle className="h-5 w-5 text-destructive" /> {tip.title}
          </CardTitle>
          <Badge variant="outline" className="text-sm bg-secondary text-secondary-foreground">{tip.category}</Badge>
        </div>
        <CardDescription className="text-sm text-foreground/80 pt-1">{tip.description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <h4 className="font-semibold mb-2 text-foreground">Steps:</h4>
        <ul className="list-decimal space-y-1 pl-5 text-sm text-foreground/90">
          {tip.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
