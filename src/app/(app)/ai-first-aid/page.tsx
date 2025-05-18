
"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { AiTipForm } from '@/components/ai-first-aid/ai-tip-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { generatePersonalizedFirstAidTip } from '@/ai/flows/personalized-first-aid-tip';
import type { PersonalizedFirstAidTipInput, PersonalizedFirstAidTipOutput } from '@/ai/flows/personalized-first-aid-tip';
import { Sparkles, AlertTriangle, Info } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AiFirstAidPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiTip, setAiTip] = useState<PersonalizedFirstAidTipOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: PersonalizedFirstAidTipInput) => {
    setIsLoading(true);
    setAiTip(null);
    setError(null);
    try {
      const result = await generatePersonalizedFirstAidTip(data);
      setAiTip(result);
    } catch (e) {
      console.error("Error generating AI tip:", e);
      setError("Sorry, we couldn't generate a tip at this time. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto">
      <PageHeader
        title="AI Powered First Aid"
        description="Get a personalized first aid tip for your pet based on their details."
      />

      <Alert variant="default" className="mb-6 bg-secondary/20 border-secondary/40 shadow-sm">
        <Info className="h-4 w-4 text-secondary-foreground/80" />
        <AlertTitle className="text-secondary-foreground/90">Important Note</AlertTitle>
        <AlertDescription className="text-secondary-foreground/70">
          This AI-generated tip is for informational purposes only and should NOT replace professional veterinary advice. 
          In any emergency, always contact your veterinarian immediately.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Enter Pet Details</CardTitle>
            <CardDescription>Provide some information about your pet to receive a tailored tip.</CardDescription>
          </CardHeader>
          <CardContent>
            <AiTipForm onSubmit={handleSubmit} isLoading={isLoading} />
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" /> AI Generated Tip
            </CardTitle>
            <CardDescription>Your personalized first aid tip will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[200px] flex flex-col items-center justify-center p-6">
            {isLoading && (
              <div className="w-full space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            )}
            {!isLoading && error && (
              <Alert variant="destructive" className="w-full">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!isLoading && !error && aiTip && (
              <Alert variant="default" className="w-full bg-primary/10 border-primary/30">
                <Sparkles className="h-4 w-4 text-primary" />
                <AlertTitle className="font-semibold text-primary">Personalized First Aid Tip:</AlertTitle>
                <AlertDescription className="text-lg text-foreground/90">
                  {aiTip.tip}
                </AlertDescription>
              </Alert>
            )}
            {!isLoading && !error && !aiTip && (
              <p className="text-muted-foreground text-center">Fill out the form to generate a tip. The AI will analyze your input to provide relevant advice.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
