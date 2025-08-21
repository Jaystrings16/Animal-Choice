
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusCircle, Loader2 } from "lucide-react";
import type { Pet } from "@/types";
import { useState } from "react";

const petFormSchema = z.object({
  name: z.string().min(1, "Pet name is required"),
  type: z.enum(["Dog", "Cat", "Other"], {
    required_error: "Pet type is required",
  }),
  age: z.coerce.number().min(0, "Age must be a positive number.").int("Age must be an integer."),
  imageUrl: z.string().url("Must be a valid URL for image (e.g., https://placehold.co/300x200.png)").optional().or(z.literal('')),
});

type PetFormValues = z.infer<typeof petFormSchema>;

// This type is for what the onPetAdded prop expects, which doesn't include id/userId/timestamps
type PetDataForCreation = Omit<Pet, 'id' | 'userId' | 'createdAt' | 'updatedAt'>;

interface AddPetFormProps {
  onPetAdded: (petData: PetDataForCreation) => Promise<void>; // Adjusted to be async
}

export function AddPetForm({ onPetAdded }: AddPetFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PetFormValues>({
    resolver: zodResolver(petFormSchema),
    defaultValues: {
      name: "",
      type: undefined,
      age: 0,
      imageUrl: "",
    },
  });

  async function onSubmit(values: PetFormValues) {
    setIsSubmitting(true);
    // The parent component (PetsPage) will handle adding userId and calling Firestore
    const petDataToCreate: PetDataForCreation = {
        name: values.name,
        type: values.type,
        age: values.age,
        imageUrl: values.imageUrl || undefined, // Set to undefined if empty string
    };
    try {
        await onPetAdded(petDataToCreate);
        form.reset();
        setIsOpen(false);
    } catch (error) {
        // Error is handled by parent (toast)
        console.error("Submission error in AddPetForm:", error);
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) form.reset(); // Reset form when dialog is closed
    }}>
      <DialogTrigger asChild>
        <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Pet
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a New Pet</DialogTitle>
          <DialogDescription>
            Enter the details for your new furry friend. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pet Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Buddy" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pet Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a pet type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Dog">Dog</SelectItem>
                      <SelectItem value="Cat">Cat</SelectItem>
                      <SelectItem value="cow">cow</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Age (months)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g. 18" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://placehold.co/300x200.png" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)} disabled={isSubmitting}>Cancel</Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Pet
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
