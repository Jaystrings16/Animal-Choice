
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
    <Card className="overflow-hidden shadow-lg h-full flex flex-col transition-transform hover:scale-[1.02] hover:shadow-xl">
      <div className="relative h-48 w-full">
        <Image
          src={tip.imageUrl || 'https://placehold.co/400x250.png'}
          alt={tip.title}
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
          data-ai-hint={`${tip.category.toLowerCase()} emergency animal`}
        />
      </div>
      <CardHeader className="p-4">
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="text-lg font-semibold text-primary flex items-center gap-2">
             <AlertTriangle className="h-5 w-5 text-destructive shrink-0" /> {tip.title}
          </CardTitle>
          <Badge variant="outline" className="text-xs whitespace-nowrap bg-secondary text-secondary-foreground">{tip.category}</Badge>
        </div>
        <CardDescription className="text-sm text-foreground/80 pt-1 line-clamp-3">{tip.description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow flex flex-col justify-end">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="steps">
            <AccordionTrigger className="text-sm font-medium hover:no-underline py-2">
              View Steps
            </AccordionTrigger>
            <AccordionContent>
              <ul className="list-decimal space-y-2 pl-5 text-sm text-foreground/90">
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
       <div className="relative h-48 w-full">
        <Image
          src={tip.imageUrl || 'https://placehold.co/400x250.png'}
          alt={tip.title}
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
          data-ai-hint={`${tip.category.toLowerCase()} emergency animal`}
        />
      </div>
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
