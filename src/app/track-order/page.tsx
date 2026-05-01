
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { PackageSearch, Loader2, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collectionGroup, query, where, getDocs, limit } from 'firebase/firestore';
import type { Order } from '@/lib/types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const trackOrderSchema = z.object({
  orderId: z.string().min(5, 'Please enter a valid Order ID.'),
});

type TrackOrderFormValues = z.infer<typeof trackOrderSchema>;

export default function TrackOrderPage() {
    const { toast } = useToast();
    const { user } = useUser();
    const firestore = useFirestore();
    const [isSearching, setIsSearching] = useState(false);
    const [foundOrder, setFoundOrder] = useState<Order | null>(null);

    const form = useForm<TrackOrderFormValues>({
        resolver: zodResolver(trackOrderSchema),
        defaultValues: { orderId: '' },
    });

    const onSubmit = async (data: TrackOrderFormValues) => {
        if (!firestore) return;
        
        setIsSearching(true);
        setFoundOrder(null);

        try {
            // Because orders are nested under users, we use collectionGroup to find it by ID
            // Security rules will only allow users to see their own orders via this method too
            const q = query(
              collectionGroup(firestore, 'orders'), 
              where('id', '==', data.orderId.trim())
            );
            
            const snapshot = await getDocs(q);
            
            if (!snapshot.empty) {
                const orderData = snapshot.docs[0].data() as Order;
                
                // Extra safety: double check it belongs to the current user if they're logged in
                if (user && orderData.userId !== user.uid) {
                    toast({
                      variant: 'destructive',
                      title: 'Access Denied',
                      description: 'This order does not belong to your account. Please log in with the correct account.'
                    });
                } else {
                    setFoundOrder(orderData);
                }
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Not Found',
                    description: 'We couldn\'t find an order with that ID. Please check and try again.',
                });
            }
        } catch (error: any) {
            console.error("Tracking error:", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'There was an issue searching for your order. Please try again later.',
            });
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-2xl mx-auto">
                 <Card className="shadow-lg">
                    <CardHeader className="text-center">
                        <PackageSearch className="h-12 w-12 text-primary mx-auto mb-4"/>
                        <CardTitle className="font-headline text-4xl font-bold">Track Your Order</CardTitle>
                        <CardDescription>Enter your Order ID to check its current status.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {!foundOrder ? (
                          <Form {...form}>
                              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                  <FormField control={form.control} name="orderId" render={({ field }) => (
                                      <FormItem>
                                          <FormLabel>Order ID</FormLabel>
                                          <FormControl><Input placeholder="e.g. jc-123-abc" {...field} className="font-mono" /></FormControl>
                                          <FormMessage />
                                      </FormItem>
                                  )}/>
                                  <Button type="submit" className="w-full font-bold text-lg" size="lg" disabled={isSearching}>
                                      {isSearching ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Searching...</> : 'Track Order'}
                                  </Button>
                              </form>
                          </Form>
                        ) : (
                          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-300">
                             <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                                <div>
                                   <p className="text-sm text-muted-foreground uppercase font-bold">Status</p>
                                   <p className="text-2xl font-bold text-primary">{foundOrder.status}</p>
                                </div>
                                <CheckCircle2 className="h-10 w-10 text-green-500" />
                             </div>

                             <div className="grid sm:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                   <p className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1">
                                      <Calendar className="h-3 w-3" /> Date Ordered
                                   </p>
                                   <p className="font-medium">{format(foundOrder.orderDate.toDate(), 'PPP')}</p>
                                </div>
                                <div className="space-y-1">
                                   <p className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1">
                                      <MapPin className="h-3 w-3" /> Ship to
                                   </p>
                                   <p className="font-medium line-clamp-2">{foundOrder.shippingAddress}</p>
                                </div>
                             </div>

                             <div className="pt-6 border-t flex flex-col sm:flex-row gap-4">
                                <Button asChild className="flex-1 font-bold">
                                   <Link href={`/account/orders/${foundOrder.id}`}>View Full Details</Link>
                                </Button>
                                <Button variant="outline" onClick={() => setFoundOrder(null)} className="flex-1">
                                   Track Another Order
                                </Button>
                             </div>
                          </div>
                        )}
                    </CardContent>
                </Card>

                {!user && (
                   <p className="text-center mt-6 text-sm text-muted-foreground">
                      Want to see all your orders in one place? <Link href="/login" className="text-primary font-bold hover:underline">Log in to your account</Link>
                   </p>
                )}
            </div>
        </div>
    );
}
