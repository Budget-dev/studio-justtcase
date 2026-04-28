'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { PackageSearch } from 'lucide-react';

const trackOrderSchema = z.object({
  orderId: z.string().min(5, 'Please enter a valid Order ID.'),
});

type TrackOrderFormValues = z.infer<typeof trackOrderSchema>;

export default function TrackOrderPage() {
    const { toast } = useToast();
    const form = useForm<TrackOrderFormValues>({
        resolver: zodResolver(trackOrderSchema),
        defaultValues: { orderId: '' },
    });

    const onSubmit = (data: TrackOrderFormValues) => {
        console.log('Tracking order:', data.orderId);
        // This is a dummy function. In a real app, you would query your order database.
        toast({
            title: 'Order Status',
            description: `Searching for Order ID: ${data.orderId}. Feature coming soon!`,
        });
        form.reset();
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-md mx-auto">
                 <Card>
                    <CardHeader className="text-center">
                        <PackageSearch className="h-12 w-12 text-primary mx-auto mb-4"/>
                        <CardTitle className="font-headline text-4xl font-bold">Track Your Order</CardTitle>
                        <CardDescription>Enter your Order ID to see its status.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField control={form.control} name="orderId" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Order ID</FormLabel>
                                        <FormControl><Input placeholder="Enter your order ID" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}/>
                                <Button type="submit" className="w-full font-bold">Track Order</Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
