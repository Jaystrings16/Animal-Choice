
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEffect } from "react";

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
import { useToast } from "@/hooks/use-toast";

const updatePetFormSchema = z.object({
  name: z.string().min(1, "Pet name is required"),
  type: z.enum(["Dog", "Cat", "Other"], {
    required_error: "Pet type is required",
  }),
  age: z.coerce.number().min(0, "Age must be a positive number").int(),
});

type UpdatePetFormValues = z.infer<typeof updatePetFormSchema>;

interface UpdatePetHealthFormProps {
  pet: Pet;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onPetUpdated: (updatedPet: Pet) => void;
}

export function UpdatePetHealthForm({ pet, isOpen, onOpenChange, onPetUpdated }: UpdatePetHealthFormProps) {
  const { toast } = useToast();

  const form = useForm<UpdatePetFormValues>({
    resolver: zodResolver(updatePetFormSchema),
    defaultValues: {
      name: pet.name,
      type: pet.type,
      age: pet.age,
    },
  });

  useEffect(() => {
    if (pet) {
      form.reset({
        name: pet.name,
        type: pet.type,
        age: pet.age,
      });
    }
  }, [pet, form]);

  async function onSubmit(values: UpdatePetFormValues) {
    const updatedPetData: Pet = {
      ...pet, // Retain ID and other existing fields like imageUrl
      ...values, // Apply updated fields
    };
    onPetUpdated(updatedPetData);
    toast({
      title: "Pet Updated!",
      description: `${values.name}'s details have been successfully updated.`,
    });
    onOpenChange(false); // Close the dialog
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit {pet.name}'s Details</DialogTitle>
          <DialogDescription>
            Update your pet's information below. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} id="update-pet-form" className="space-y-4 py-4">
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
                  <FormLabel>Age (years)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g. 3" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="submit" form="update-pet-form" className="bg-primary hover:bg-primary/90 text-primary-foreground">Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
