
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, PlusCircle, Loader2 } from "lucide-react";
import type { HealthRecord } from "@/types";
import { useState } from "react";

const treatmentRecordSchema = z.object({
  treatment: z.string().min(1, "Treatment description is required"),
  date: z.date({ required_error: "Date of treatment is required" }),
  notes: z.string().optional(),
});

// Form values type
type TreatmentRecordFormValues = z.infer<typeof treatmentRecordSchema>;

// Type for data passed to onRecordAdded callback (Firestore structure without IDs/auto-timestamps)
type HealthRecordDataForCreation = Omit<HealthRecord, 'id' | 'petId' | 'userId' | 'createdAt'>;


interface AddTreatmentRecordFormProps {
  petId: string; // Parent will pass this
  onRecordAdded: (recordData: HealthRecordDataForCreation) => Promise<void>; // Adjusted to be async
}

export function AddTreatmentRecordForm({ petId, onRecordAdded }: AddTreatmentRecordFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TreatmentRecordFormValues>({
    resolver: zodResolver(treatmentRecordSchema),
    defaultValues: {
      treatment: "",
      date: new Date(),
      notes: "",
    },
  });

  async function onSubmit(values: TreatmentRecordFormValues) {
    setIsSubmitting(true);
    const recordDataToCreate: HealthRecordDataForCreation = {
        treatment: values.treatment,
        date: values.date.toISOString(), // Store as ISO string
        notes: values.notes || undefined,
    };
    try {
        await onRecordAdded(recordDataToCreate); // Parent (PetsPage) handles Firestore call with petId and userId
        form.reset({ treatment: "", date: new Date(), notes: ""}); // Reset with new Date object
        setIsOpen(false);
    } catch (error) {
        // Error is handled by parent (toast)
        console.error("Submission error in AddTreatmentRecordForm:", error);
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) form.reset({ treatment: "", date: new Date(), notes: ""}); // Reset form when dialog is closed
    }}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <PlusCircle className="mr-2 h-4 w-4" /> Add Treatment Record
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Treatment Record</DialogTitle>
          <DialogDescription>
            Log a new health treatment for your pet.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="treatment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Treatment / Procedure</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Annual Vaccination" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Date of Treatment</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => field.onChange(date || new Date())} // Ensure a date is always passed
                        disabled={(date) =>
                          date > new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g. Vet remarked on good coat condition." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)} disabled={isSubmitting}>Cancel</Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Record
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
