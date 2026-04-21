'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Wand2 } from 'lucide-react';

const recommenderSchema = z.object({
  phoneModel: z.string().min(3, 'Please enter a valid phone model.'),
  desiredStyle: z.string().min(1, 'Please select a style.'),
  protectionNeeds: z.string().min(1, 'Please select protection needs.'),
  otherPreferences: z.string().optional(),
});

type RecommenderFormValues = z.infer<typeof recommenderSchema>;

interface RecommenderFormProps {
  onSubmit: (data: RecommenderFormValues) => void;
  isLoading: boolean;
}

const RecommenderForm = ({ onSubmit, isLoading }: RecommenderFormProps) => {
  const form = useForm<RecommenderFormValues>({
    resolver: zodResolver(recommenderSchema),
    defaultValues: {
      phoneModel: 'iPhone 15 Pro',
      desiredStyle: 'minimalist',
      protectionNeeds: 'slim profile',
      otherPreferences: '',
    },
  });

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Find Your Match</CardTitle>
        <CardDescription>Fill out your preferences below.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="phoneModel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Model</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Samsung Galaxy S24 Ultra" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="desiredStyle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Desired Style</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a style" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="minimalist">Minimalist</SelectItem>
                      <SelectItem value="rugged">Rugged</SelectItem>
                      <SelectItem value="transparent">Transparent</SelectItem>
                      <SelectItem value="fashionable">Fashionable</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="protectionNeeds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Protection Needs</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select protection needs" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="maximum drop protection">Maximum Drop Protection</SelectItem>
                      <SelectItem value="scratch resistance">Scratch Resistance</SelectItem>
                      <SelectItem value="slim profile">Slim Profile</SelectItem>
                      <SelectItem value="waterproof">Waterproof</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="otherPreferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other Preferences (optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., with a card holder, specific color, MagSafe compatible" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full font-bold text-lg" size="lg">
              <Wand2 className="mr-2 h-5 w-5" /> {isLoading ? 'Generating...' : 'Get Recommendations'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default RecommenderForm;
