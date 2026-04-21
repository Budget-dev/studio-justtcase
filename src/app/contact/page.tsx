'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, Phone, Instagram } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
    const { toast } = useToast();
    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: { name: '', email: '', message: '' },
    });

    const onSubmit = (data: ContactFormValues) => {
        console.log('Contact form submitted:', data);
        toast({
            title: 'Message Sent!',
            description: "Thanks for reaching out. We'll get back to you shortly.",
        });
        form.reset();
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Contact Us</h1>
                <p className="mt-2 text-lg text-muted-foreground">Have a question? We'd love to hear from you.</p>
            </div>
            <div className="mt-12 grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                 <Card>
                    <CardHeader>
                        <CardTitle>Send a Message</CardTitle>
                        <CardDescription>Fill out the form and we'll get back to you.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="email" render={({ field }) => (
                                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <FormField control={form.control} name="message" render={({ field }) => (
                                    <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
                                )}/>
                                <Button type="submit" className="w-full">Send Message</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
                <div className="space-y-8 flex flex-col justify-center">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-full"><Phone className="h-5 w-5"/></div>
                        <div>
                            <h3 className="text-lg font-semibold">Whatsapp</h3>
                            <a href="https://wa.me/917036399899" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">+91 7036 399 899</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                         <div className="bg-primary text-primary-foreground p-3 rounded-full"><Mail className="h-5 w-5"/></div>
                        <div>
                            <h3 className="text-lg font-semibold">Mail</h3>
                            <a href="mailto:queriesjusttcase@gmail.com" className="text-muted-foreground hover:text-primary">queriesjusttcase@gmail.com</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-full"><Instagram className="h-5 w-5"/></div>
                        <div>
                            <h3 className="text-lg font-semibold">Instagram</h3>
                            <a href="https://instagram.com/justtcase" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">@justtcase</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
