'use client';

import { useRouter } from 'next/navigation';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Image from 'next/image';
import Link from 'next/link';
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp, doc, writeBatch } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const checkoutSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  address: z.string().min(5),
  city: z.string().min(2),
  zip: z.string().min(5),
  card: z.string().length(16, "Dummy card number must be 16 digits"),
  expiry: z.string().length(5, "Expiry must be in MM/YY format"),
  cvc: z.string().length(3, "CVC must be 3 digits"),
});

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { 
      email: user?.email || "", 
      name: user?.displayName || "", 
      address: "", 
      city: "", 
      zip: "", 
      card: "", 
      expiry: "", 
      cvc: "" 
    },
  });

  const onSubmit = async (data: z.infer<typeof checkoutSchema>) => {
    if (!user || !firestore) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "You must be logged in to place an order.",
        });
        return;
    }

    try {
        const orderData = {
            userId: user.uid,
            userEmail: user.email || 'N/A',
            orderDate: serverTimestamp(),
            totalAmount: cartTotal,
            status: 'Pending' as const,
            shippingAddress: `${data.address}, ${data.city}, ${data.zip}`,
            paymentConfirmationDetails: `Card ending in ${data.card.slice(-4)}`
        };

        // Create the main order document
        const orderRef = await addDoc(collection(firestore, 'users', user.uid, 'orders'), orderData);
        
        // Create a batch write for all the order items
        const batch = writeBatch(firestore);
        cartItems.forEach(item => {
            const itemRef = doc(collection(firestore, 'users', user.uid, 'orders', orderRef.id, 'items'));
            batch.set(itemRef, {
                productId: item.product.id,
                quantity: item.quantity,
                priceAtPurchase: item.product.price,
                productName: item.product.name,
                productImageUrl: item.product.imageUrl,
            });
        });

        // Commit the batch
        await batch.commit();

        clearCart();
        router.push('/checkout/success');
    } catch (error) {
        console.error("Failed to create order:", error);
        toast({
            variant: "destructive",
            title: "Order Failed",
            description: "There was an issue placing your order. Please try again.",
        });
    }
  };

  if (cartItems.length === 0) {
    return (
        <div className="container mx-auto px-4 py-12 text-center">
            <h1 className="text-2xl font-bold">Your cart is empty.</h1>
            <Button asChild className="mt-4"><Link href="/products">Go shopping</Link></Button>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-headline text-4xl font-bold text-center">Checkout</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-10 grid lg:grid-cols-2 gap-12">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Shipping & Payment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="grid grid-cols-2 gap-4">
                 <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                 <FormField control={form.control} name="zip" render={({ field }) => (
                    <FormItem><FormLabel>ZIP Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                </div>
              </div>
              <div className="space-y-4 pt-4 border-t">
                 <FormField control={form.control} name="card" render={({ field }) => (
                    <FormItem><FormLabel>Card Number (dummy)</FormLabel><FormControl><Input placeholder="XXXX XXXX XXXX XXXX" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                <div className="grid grid-cols-2 gap-4">
                 <FormField control={form.control} name="expiry" render={({ field }) => (
                    <FormItem><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input placeholder="MM/YY" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                 <FormField control={form.control} name="cvc" render={({ field }) => (
                    <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="XXX" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div>
            <Card>
              <CardHeader><CardTitle className="font-headline text-2xl">Order Summary</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map(item => (
                  <div key={item.product.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="relative h-16 w-16 rounded-md overflow-hidden">
                          <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-semibold">{item.product.name}</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                    </div>
                    <p className="font-medium">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <div className="pt-4 border-t space-y-2">
                    <div className="flex justify-between"><span>Subtotal</span><span>₹{cartTotal.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>₹0.00</span></div>
                    <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{cartTotal.toFixed(2)}</span></div>
                </div>
              </CardContent>
            </Card>
            <Button type="submit" size="lg" className="w-full mt-6 font-bold text-lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Processing...' : `Pay ₹${cartTotal.toFixed(2)}`}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
