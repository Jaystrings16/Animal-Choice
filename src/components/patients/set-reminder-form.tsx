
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
  DialogClose,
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
import { format, parseISO } from "date-fns";
import { CalendarIcon, PlusCircle, Loader2, BellPlus } from "lucide-react";
import type { AppointmentReminder } from "@/types";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";
import { addAppointmentReminder } from "@/lib/firebase/firestore";

const reminderFormSchema = z.object({
  petOwnerId: z.string().min(1, "Pet Owner User ID is required."),
  petId: z.string().optional(),
  petName: z.string().optional(),
  reminderTitle: z.string().min(3, "Reminder title must be at least 3 characters."),
  reminderDate: z.date({ required_error: "Reminder date is required." }),
  notes: z.string().optional(),
});

type ReminderFormValues = z.infer<typeof reminderFormSchema>;

interface SetReminderFormProps {
  onReminderSet: () => void; // Callback to refresh the list
}

export function SetReminderForm({ onReminderSet }: SetReminderFormProps) {
  const { user } = useAuth(); // Vet user
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ReminderFormValues>({
    resolver: zodResolver(reminderFormSchema),
    defaultValues: {
      petOwnerId: "",
      petId: "",
      petName: "",
      reminderTitle: "",
      reminderDate: new Date(),
      notes: "",
    },
  });

  async function onSubmit(values: ReminderFormValues) {
    if (!user || user.uid === values.petOwnerId) {
        toast({ title: "Error", description: "Vets cannot set reminders for themselves.", variant: "destructive"});
        return;
    }
    setIsSubmitting(true);
    try {
      const reminderData: Omit<AppointmentReminder, 'id' | 'createdAt' | 'updatedAt'> = {
        vetId: user.uid,
        petOwnerId: values.petOwnerId,
        petId: values.petId || undefined,
        petName: values.petName || undefined,
        reminderTitle: values.reminderTitle,
        reminderDate: values.reminderDate.toISOString(),
        notes: values.notes || undefined,
        status: 'pending',
      };
      await addAppointmentReminder(reminderData);
      toast({ title: "Reminder Set!", description: `Reminder for "${values.reminderTitle}" has been set.` });
      form.reset();
      setIsOpen(false);
      onReminderSet(); // Call the callback to refresh
    } catch (error) {
      console.error("Failed to set reminder:", error);
      toast({ title: "Error", description: "Could not set reminder. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <BellPlus className="mr-2 h-4 w-4" /> Set New Reminder
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Set Appointment Reminder</DialogTitle>
          <DialogDescription>
            Fill in the details to set a reminder for a pet owner.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
            <FormField
              control={form.control}
              name="petOwnerId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pet Owner User ID</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Pet Owner's User ID" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="reminderTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reminder Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Annual Vaccination, Checkup" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reminderDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Reminder Date</FormLabel>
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
                        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() -1)) } // Disable past dates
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
              name="petId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pet ID (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter specific Pet ID if applicable" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="petName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pet Name (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Pet's Name if applicable" {...field} />
                  </FormControl>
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
                    <Textarea placeholder="e.g., Bring vaccination records." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                 <Button type="button" variant="outline" disabled={isSubmitting}>Cancel</Button>
              </DialogClose>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Reminder
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
