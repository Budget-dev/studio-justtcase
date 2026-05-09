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
import { collection, serverTimestamp, doc, writeBatch, query, where, getDocs, limit } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Truck, Loader2, TicketPercent } from 'lucide-react';
import { createRazorpayOrder } from './razorpay-action';
import Script from 'next/script';
import { useState, useMemo } from 'react';
import type { Coupon, Product } from '@/lib/types';

const checkoutSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  address: z.string().min(5),
  city: z.string().min(2),
  zip: z.string().min(5),
  paymentMethod: z.enum(['cod', 'upi'], {
    required_error: "You need to select a payment method.",
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

type AppliedDiscount = {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  source: 'universal' | 'product';
  productId?: string;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<AppliedDiscount | null>(null);
  const [isVerifyingCoupon, setIsVerifyingCoupon] = useState(false);

  const discountAmount = useMemo(() => {
    if (!appliedDiscount) return 0;
    
    if (appliedDiscount.source === 'universal') {
      if (appliedDiscount.type === 'percentage') {
        return (cartTotal * appliedDiscount.value) / 100;
      }
      return appliedDiscount.value;
    } else {
      // Product-specific discount: Only apply to the matched product(s) in cart
      const matchedItems = cartItems.filter(item => item.product.id === appliedDiscount.productId);
      return matchedItems.reduce((acc, item) => {
        const itemSubtotal = item.product.price * item.quantity;
        if (appliedDiscount.type === 'percentage') {
          return acc + (itemSubtotal * appliedDiscount.value) / 100;
        }
        return acc + (appliedDiscount.value * item.quantity);
      }, 0);
    }
  }, [cartTotal, appliedDiscount, cartItems]);

  const finalTotal = Math.max(0, cartTotal - discountAmount);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { 
      email: user?.email || "", 
      name: user?.displayName || "", 
      address: "", 
      city: "", 
      zip: "",
      paymentMethod: 'cod',
    },
  });

  const handleApplyCoupon = async () => {
    if (!firestore || !couponCode) return;
    setIsVerifyingCoupon(true);
    
    const normalizedCode = couponCode.trim().toUpperCase();

    try {
      // 1. Check Product-Specific Coupons in Cart
      const productWithCoupon = cartItems.find(item => item.product.coupon?.toUpperCase() === normalizedCode);
      if (productWithCoupon) {
        setAppliedDiscount({
          code: normalizedCode,
          type: productWithCoupon.product.couponDiscountType || 'percentage',
          value: productWithCoupon.product.couponDiscountValue || 0,
          source: 'product',
          productId: productWithCoupon.product.id
        });
        toast({ title: 'Product Coupon Applied!', description: `Applied for ${productWithCoupon.product.name}` });
        setIsVerifyingCoupon(false);
        return;
      }

      // 2. Check Universal Coupons (Search by code, though security rules might only allow 'get' by ID)
      // If we use code as doc ID, it's safer. Let's try direct document fetch first.
      const q = query(
        collection(firestore, 'coupons'), 
        where('code', '==', normalizedCode), 
        where('isActive', '==', true),
        limit(1)
      );
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const couponData = querySnapshot.docs[0].data() as Coupon;
        setAppliedDiscount({
          code: normalizedCode,
          type: couponData.discountType,
          value: couponData.discountValue,
          source: 'universal'
        });
        toast({ title: 'Universal Coupon Applied!', description: 'Discount applied to your entire order.' });
      } else {
        toast({ variant: 'destructive', title: 'Invalid Coupon', description: 'The coupon code is incorrect or expired.' });
        setAppliedDiscount(null);
      }
    } catch (error) {
      console.error("Coupon error:", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not verify coupon. Please try again.' });
    } finally {
      setIsVerifyingCoupon(false);
    }
  };

  const saveOrderToFirestore = async (data: CheckoutFormValues, paymentRef: string) => {
    if (!user || !firestore) return;

    try {
      const batch = writeBatch(firestore);
      const orderRef = doc(collection(firestore, 'users', user.uid, 'orders'));
      
      const orderData = {
          id: orderRef.id,
          userId: user.uid,
          userEmail: user.email || 'N/A',
          orderDate: serverTimestamp(),
          totalAmount: finalTotal,
          discountAmount: discountAmount,
          appliedCoupon: appliedDiscount?.code || null,
          status: 'Pending' as const,
          shippingAddress: `${data.address}, ${data.city}, ${data.zip}`,
          paymentConfirmationDetails: paymentRef,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
      };

      batch.set(orderRef, orderData);
      
      cartItems.forEach(item => {
          const itemRef = doc(collection(firestore, 'users', user.uid, 'orders', orderRef.id, 'items'));
          batch.set(itemRef, {
              id: itemRef.id,
              orderId: orderRef.id,
              productId: item.product.id,
              quantity: item.quantity,
              priceAtPurchase: item.product.price,
              productName: item.product.name,
              productImageUrl: item.product.imageUrl,
          });
      });

      await batch.commit();
      clearCart();
      router.push('/checkout/success');
    } catch (error: any) {
      console.error("Firestore batch error:", error);
      throw new Error(error.message || "Failed to save order. Please try again.");
    }
  };

  const onSubmit = async (data: CheckoutFormValues) => {
    if (!user || !firestore) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "You must be logged in to place an order.",
        });
        return;
    }

    setIsProcessing(true);

    try {
        if (data.paymentMethod === 'upi') {
            const orderResponse = await createRazorpayOrder(finalTotal);
            
            const options = {
                key: orderResponse.key,
                amount: orderResponse.amount,
                currency: "INR",
                name: "Justtcase",
                description: "Purchase from Justtcase Store",
                order_id: orderResponse.orderId,
                handler: async function (response: any) {
                    try {
                        await saveOrderToFirestore(data, `Razorpay ID: ${response.razorpay_payment_id}`);
                    } catch (e: any) {
                        toast({ variant: 'destructive', title: 'Order Save Error', description: e.message });
                        setIsProcessing(false);
                    }
                },
                prefill: {
                    name: data.name,
                    email: data.email,
                },
                theme: {
                    color: "#F59E0B",
                },
                modal: {
                    ondismiss: function() {
                        setIsProcessing(false);
                    }
                }
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } else {
            await saveOrderToFirestore(data, 'Cash on Delivery');
        }
    } catch (error: any) {
        console.error("Order process error:", error);
        toast({
            variant: "destructive",
            title: "Order Failed",
            description: error.message || "There was an issue processing your order.",
        });
        setIsProcessing(false);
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
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl font-bold text-center">Checkout</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-10 grid lg:grid-cols-2 gap-12">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Shipping Information</CardTitle>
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
                </CardContent>
              </Card>

              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="space-y-4"
                          >
                            <FormItem>
                              <Card className="p-4 has-[:checked]:border-primary">
                                <FormControl>
                                  <RadioGroupItem value="cod" id="cod" className="peer sr-only"/>
                                </FormControl>
                                <FormLabel htmlFor="cod" className="flex items-center gap-4 cursor-pointer">
                                  <Truck className="h-6 w-6"/>
                                  <div className="grid gap-1.5">
                                    <span className="font-semibold">Cash on Delivery (COD)</span>
                                    <span className="text-sm text-muted-foreground">Pay with cash upon delivery.</span>
                                  </div>
                                </FormLabel>
                              </Card>
                            </FormItem>
                            <FormItem>
                              <Card className="p-4 has-[:checked]:border-primary">
                                <FormControl>
                                  <RadioGroupItem value="upi" id="upi" className="peer sr-only" />
                                </FormControl>
                                <FormLabel htmlFor="upi" className="flex items-center gap-4 cursor-pointer">
                                  <CreditCard className="h-6 w-6"/>
                                  <div className="grid gap-1.5">
                                    <span className="font-semibold">UPI / Online Payment (Razorpay)</span>
                                    <span className="text-sm text-muted-foreground">Pay securely via UPI, NetBanking or Wallets.</span>
                                  </div>
                                </FormLabel>
                              </Card>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage className="pt-2"/>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div>
            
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
                      
                      <div className="py-2">
                        <div className="flex gap-2">
                          <Input 
                            placeholder="Coupon Code" 
                            value={couponCode} 
                            onChange={(e) => setCouponCode(e.target.value)} 
                            className="h-9 uppercase font-bold"
                            disabled={isVerifyingCoupon || !!appliedDiscount}
                          />
                          <Button 
                            type="button" 
                            variant={appliedDiscount ? "secondary" : "outline"} 
                            size="sm" 
                            onClick={handleApplyCoupon}
                            disabled={isVerifyingCoupon || !couponCode || !!appliedDiscount}
                          >
                            {isVerifyingCoupon ? <Loader2 className="h-4 w-4 animate-spin" /> : appliedDiscount ? 'Applied' : 'Apply'}
                          </Button>
                          {appliedDiscount && (
                            <Button type="button" variant="ghost" size="sm" onClick={() => {setAppliedDiscount(null); setCouponCode('');}}>Remove</Button>
                          )}
                        </div>
                        {appliedDiscount && (
                          <p className="text-xs text-green-600 mt-1 font-medium flex items-center gap-1">
                            <TicketPercent className="h-3 w-3" />
                            {appliedDiscount.code} applied: -₹{discountAmount.toFixed(2)}
                          </p>
                        )}
                      </div>

                      <div className="flex justify-between"><span>Shipping</span><span>₹0.00</span></div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-green-600 font-medium">
                          <span>Discount</span>
                          <span>-₹{discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>Total</span>
                        <span>₹{finalTotal.toFixed(2)}</span>
                      </div>
                  </div>
                </CardContent>
              </Card>
              <Button type="submit" size="lg" className="w-full mt-6 font-bold text-lg" disabled={isProcessing}>
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Place Order (₹${finalTotal.toFixed(2)})`
                  )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
}
