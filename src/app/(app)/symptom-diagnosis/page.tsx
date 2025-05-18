
"use client";

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { diagnosePetSymptoms } from '@/ai/flows/symptom-diagnosis-flow';
import type { DiagnosePetSymptomsInput, DiagnosePetSymptomsOutput } from '@/ai/flows/symptom-diagnosis-flow';
import { Sparkles, AlertTriangle, Info, FileText, CheckCircle, ListChecks, HelpCircle, ShieldAlert, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const symptomFormSchema = z.object({
  symptoms: z.string().min(10, "Please describe symptoms in at least 10 characters.").max(1000, "Symptoms description is too long (max 1000 characters)."),
  petType: z.enum(['Dog', 'Cat', 'Other'], { required_error: "Pet type is required." }),
  petAge: z.coerce.number().min(0, "Age must be a positive number.").int("Age must be a whole number.").max(30, "Age seems unusually high."),
});

type SymptomFormValues = z.infer<typeof symptomFormSchema>;

export default function SymptomDiagnosisPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<DiagnosePetSymptomsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<SymptomFormValues>({
    resolver: zodResolver(symptomFormSchema),
    defaultValues: {
      symptoms: "",
      petType: undefined,
      petAge: 0,
    },
  });

  const handleSubmit = async (data: DiagnosePetSymptomsInput) => {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const result = await diagnosePetSymptoms(data);
      setAiResponse(result);
    } catch (e: any) {
      console.error("Error generating symptom diagnosis:", e);
      toast({
        title: "Diagnosis Error",
        description: e.message || "Sorry, we couldn't analyze the symptoms at this time. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto">
      <PageHeader
        title="AI Symptom Checker"
        description="Describe your pet's symptoms to get AI-powered insights."
      />

      <Alert variant="destructive" className="mb-6 bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-700/50 shadow-md">
        <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
        <AlertTitle className="text-red-700 dark:text-red-300 font-semibold">CRITICAL WARNING & DISCLAIMER</AlertTitle>
        <AlertDescription className="text-red-600 dark:text-red-400/90">
          This tool provides potential information based on AI analysis and is NOT a substitute for professional veterinary diagnosis or treatment.
          <strong> If your pet is in distress or you are concerned, contact your veterinarian or an emergency pet hospital IMMEDIATELY.</strong>
          Do not rely solely on this tool for medical decisions.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><FileText className="text-primary" /> Describe Symptoms</CardTitle>
            <CardDescription>Provide details about your pet and their symptoms for analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="petType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pet Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select pet type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Dog">Dog</SelectItem>
                          <SelectItem value="Cat">Cat</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="petAge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pet Age (years)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g. 5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="symptoms"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Symptoms Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g. My dog has been coughing for 2 days, seems lethargic, and has a decreased appetite."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-base py-3">
                  {isLoading ? (
                     <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing Symptoms...</>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" /> Get AI Insights
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" /> AI-Generated Insights
            </CardTitle>
            <CardDescription>Potential insights based on the information provided. Review carefully.</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[300px] space-y-4 p-6">
            {isLoading && (
              <div className="w-full space-y-4 pt-4">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-8 w-full mt-6" />
              </div>
            )}
            {!isLoading && aiResponse && (
              <>
                {aiResponse.vetRecommendation && (
                  <Alert variant={aiResponse.vetRecommendation.toLowerCase().includes("immediate") ? "destructive" : "default"} 
                         className={`shadow-md ${aiResponse.vetRecommendation.toLowerCase().includes("immediate") 
                                    ? "bg-red-50 border-red-300 dark:bg-red-900/40 dark:border-red-600" 
                                    : "bg-primary/10 border-primary/30"}`}>
                    <ShieldAlert className={`h-5 w-5 ${aiResponse.vetRecommendation.toLowerCase().includes("immediate") ? "text-red-600 dark:text-red-400" : "text-primary"}`} />
                    <AlertTitle className={`font-semibold ${aiResponse.vetRecommendation.toLowerCase().includes("immediate") ? "text-red-700 dark:text-red-300" : "text-primary"}`}>Veterinary Recommendation</AlertTitle>
                    <AlertDescription className={`${aiResponse.vetRecommendation.toLowerCase().includes("immediate") ? "text-red-600 dark:text-red-500" : "text-foreground/90"}`}>
                      {aiResponse.vetRecommendation}
                    </AlertDescription>
                  </Alert>
                )}

                {aiResponse.possibleDiagnoses && aiResponse.possibleDiagnoses.length > 0 && (
                  <div className="p-3 rounded-md bg-background/30 border">
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-1 text-foreground/90"><HelpCircle className="text-secondary h-5 w-5" />Possible Diagnoses:</h3>
                    <ul className="list-disc list-inside pl-2 space-y-1 text-foreground/80">
                      {aiResponse.possibleDiagnoses.map((diag, i) => <li key={i}>{diag}</li>)}
                    </ul>
                  </div>
                )}

                {aiResponse.healthSuggestions && aiResponse.healthSuggestions.length > 0 && (
                  <div className="p-3 rounded-md bg-background/30 border">
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-1 text-foreground/90"><CheckCircle className="text-secondary h-5 w-5" />Health Suggestions:</h3>
                    <ul className="list-disc list-inside pl-2 space-y-1 text-foreground/80">
                      {aiResponse.healthSuggestions.map((sug, i) => <li key={i}>{sug}</li>)}
                    </ul>
                  </div>
                )}

                {aiResponse.nextSteps && aiResponse.nextSteps.length > 0 && (
                  <div className="p-3 rounded-md bg-background/30 border">
                    <h3 className="font-semibold text-lg flex items-center gap-2 mb-1 text-foreground/90"><ListChecks className="text-secondary h-5 w-5" />Next Steps:</h3>
                    <ul className="list-disc list-inside pl-2 space-y-1 text-foreground/80">
                      {aiResponse.nextSteps.map((step, i) => <li key={i}>{step}</li>)}
                    </ul>
                  </div>
                )}
                
              </>
            )}
             {!isLoading && !aiResponse && (
              <div className="flex flex-col items-center justify-center h-full text-center p-6">
                <FileText className="h-20 w-20 text-muted-foreground/40 mb-6" />
                <p className="text-lg text-muted-foreground">Your pet's AI insights will appear here once you submit their symptoms.</p>
                 <p className="text-sm text-muted-foreground mt-2">Please fill out the form on the left.</p>
              </div>
            )}
          </CardContent>
          {!isLoading && aiResponse && aiResponse.disclaimer && (
            <CardFooter className="pt-4 mt-4 border-t bg-muted/50">
                <p className="text-xs text-muted-foreground">{aiResponse.disclaimer}</p>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
