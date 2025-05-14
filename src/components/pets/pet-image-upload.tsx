
"use client";

import { useState, type ChangeEvent } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadCloud, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PetImageUploadProps {
  petId: string;
  onImageUploaded: (petId: string, imageUrl: string, file: File) => void;
}

export function PetImageUpload({ petId, onImageUploaded }: PetImageUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
      setPreviewUrl(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select an image to upload.",
        variant: "destructive",
      });
      return;
    }

    // Simulate upload process
    // In a real app, this would upload to Firebase Storage and return the URL
    toast({
      title: "Uploading...",
      description: `Uploading ${selectedFile.name}.`,
    });

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockImageUrl = URL.createObjectURL(selectedFile); // Use blob URL for local preview
    onImageUploaded(petId, mockImageUrl, selectedFile);

    toast({
      title: "Image Uploaded!",
      description: `${selectedFile.name} has been uploaded.`,
    });
    setSelectedFile(null);
    setPreviewUrl(null); 
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    // Reset file input if needed
    const fileInput = document.getElementById('pet-image-upload-input') as HTMLInputElement;
    if (fileInput) fileInput.value = '';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Pet Image</CardTitle>
        <CardDescription>Add a new photo of your pet.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {previewUrl && (
          <div className="relative group w-full aspect-video rounded-md overflow-hidden border">
            <Image src={previewUrl} alt="Selected pet image preview" layout="fill" objectFit="contain" />
            <Button 
              variant="destructive" 
              size="icon" 
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={clearSelection}
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
        <Input 
          id="pet-image-upload-input"
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          className="file:text-primary file:font-semibold file:mr-2"
        />
        {selectedFile && (
          <p className="text-sm text-muted-foreground">Selected file: {selectedFile.name}</p>
        )}
        <Button onClick={handleUpload} disabled={!selectedFile} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <UploadCloud className="mr-2 h-4 w-4" /> Upload Image
        </Button>
      </CardContent>
    </Card>
  );
}
