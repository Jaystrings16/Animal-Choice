
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";
import type { PersonalizedFirstAidTipInput } from "@/ai/flows/personalized-first-aid-tip";

const aiTipFormSchema = z.object({
  breed: z.string().min(1, "Pet breed is required."),
  age: z.coerce.number().min(0, "Age must be a positive number.").int("Age must be a whole number."),
  healthRecords: z.string().min(10, "Please provide a brief health summary (at least 10 characters).").max(500, "Health summary is too long (max 500 characters)."),
});

type AiTipFormValues = z.infer<typeof aiTipFormSchema>;

interface AiTipFormProps {
  onSubmit: (data: PersonalizedFirstAidTipInput) => Promise<void>;
  isLoading: boolean;
}

export function AiTipForm({ onSubmit, isLoading }: AiTipFormProps) {
  const form = useForm<AiTipFormValues>({
    resolver: zodResolver(aiTipFormSchema),
    defaultValues: {
      breed: "",
      age: 0,
      healthRecords: "",
    },
  });

  const handleFormSubmit = async (values: AiTipFormValues) => {
    // The AI flow expects age in years, so we convert from months.
    const dataForAI: PersonalizedFirstAidTipInput = {
      ...values,
      age: Math.round(values.age / 12),
    };
    await onSubmit(dataForAI);
    // form.reset(); // Optionally reset form after submission
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="breed"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pet Breed</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Labrador Retriever" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="age"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pet Age (months)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g. 18" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="healthRecords"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Brief Health Summary</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g. Generally healthy, slight allergy to pollen, up to date on vaccinations."
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          {isLoading ? (
            "Generating Tip..."
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" /> Get Personalized Tip
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
