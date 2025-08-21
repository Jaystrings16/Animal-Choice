
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import type { Pet } from "@/types";
import { Loader2 } from "lucide-react";


const updatePetFormSchema = z.object({
  name: z.string().min(1, "Pet name is required"),
  type: z.enum(["Dog", "Cat", "Other"], {
    required_error: "Pet type is required",
  }),
  age: z.coerce.number().min(0, "Age must be a positive number.").int("Age must be an integer."),
  imageUrl: z.string().url("Must be a valid URL for image (e.g., https://placehold.co/300x200.png)").optional().or(z.literal('')),
});

// This type reflects the values from the form
type UpdatePetFormValues = z.infer<typeof updatePetFormSchema>;

interface UpdatePetHealthFormProps {
  pet: Pet; // The full Pet object, including id and userId
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onPetUpdated: (updatedPet: Pet) => Promise<void>; // Adjusted to be async
}

export function UpdatePetHealthForm({ pet, isOpen, onOpenChange, onPetUpdated }: UpdatePetHealthFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<UpdatePetFormValues>({
    resolver: zodResolver(updatePetFormSchema),
    // Default values are set by useEffect below when `pet` prop changes or dialog opens
  });

  useEffect(() => {
    if (pet && isOpen) { // Reset form only when dialog opens with new pet data
      form.reset({
        name: pet.name,
        type: pet.type,
        age: pet.age,
        imageUrl: pet.imageUrl || "",
      });
    }
  }, [pet, isOpen, form]);

  async function onSubmit(values: UpdatePetFormValues) {
    setIsSubmitting(true);
    const updatedPetData: Pet = {
      ...pet, // Retain ID, userId, createdAt, etc.
      name: values.name,
      type: values.type,
      age: values.age,
      imageUrl: values.imageUrl || undefined,
    };
    try {
        await onPetUpdated(updatedPetData); // Parent handles Firestore update & toast
        onOpenChange(false); // Close the dialog
    } catch (error) {
        // Error is handled by parent (toast)
        console.error("Submission error in UpdatePetForm:", error);
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        onOpenChange(open);
        if(!open) form.reset(); // Reset form if dialog is closed without saving
    }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit {pet?.name}'s Details</DialogTitle>
          <DialogDescription>
            Update your pet's information below. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} id={`update-pet-form-${pet?.id}`} className="space-y-4 py-4">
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
                    defaultValue={field.value} // This should be correctly set by form.reset
                    value={field.value} // Ensure value is controlled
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
          </form>
        </Form>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>Cancel</Button>
          <Button type="submit" form={`update-pet-form-${pet?.id}`} className="bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
