
"use client";

import { useState, useEffect, useMemo } from 'react';
import { PageHeader } from '@/components/page-header';
import { TipCard } from '@/components/first-aid/tip-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockFirstAidTips } from '@/lib/mock-data';
import type { FirstAidTip } from '@/types';
import { Search, LifeBuoy } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';


export default function FirstAidPage() {
  const [tips, setTips] = useState<FirstAidTip[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    setTips(mockFirstAidTips);
  }, []);

  const categories = useMemo(() => {
    const allCategories = new Set(tips.map(tip => tip.category));
    return ['All', ...Array.from(allCategories).sort()];
  }, [tips]);

  const filteredTips = useMemo(() => {
    return tips.filter(tip => {
      const matchesCategory = selectedCategory === 'All' || tip.category === selectedCategory;
      const matchesSearch = searchTerm === '' ||
        tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tip.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tip.steps.some(step => step.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [tips, searchTerm, selectedCategory]);

  return (
    <div className="container mx-auto">
      <PageHeader title="First Aid Emergency Tips" description="Quick guidance for common pet emergencies." />
      
      <Card className="mb-6 p-4 bg-secondary/20 border-secondary/40 shadow-sm">
        <CardHeader className="p-2">
            <CardTitle className="flex items-center text-secondary-foreground/80"><LifeBuoy className="mr-2 h-5 w-5"/>Important Disclaimer</CardTitle>
        </CardHeader>
        <CardContent className="p-2">
            <CardDescription className="text-sm text-secondary-foreground/70">
            The information provided here is for general guidance only and is not a substitute for professional veterinary advice. 
            Always seek immediate care from a qualified veterinarian for any pet emergency.
            </CardDescription>
        </CardContent>
      </Card>

      <div className="mb-6 flex flex-col gap-4 md:flex-row">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search tips by title, symptom, or step..."
            className="w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-[220px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredTips.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip) => (
            <TipCard key={tip.id} tip={tip} />
          ))}
        </div>
      ) : (
         <Card className="text-center py-12 shadow-lg">
          <CardHeader>
            <Search className="mx-auto h-16 w-16 text-muted-foreground/70" />
            <CardTitle className="mt-4 text-2xl font-semibold">No Tips Found</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-lg">
              No first aid tips match your current search or filter criteria. Try adjusting your search.
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
