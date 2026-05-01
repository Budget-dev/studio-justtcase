
'use client';

import { useParams, useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useCollection, useMemoFirebase } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Package, MapPin, CreditCard, Calendar } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import type { Order, OrderItem } from '@/lib/types';

export default function OrderDetailPage() {
  const params = useParams<{ orderId: string }>();
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();

  const orderDocRef = useMemoFirebase(() => {
    if (!firestore || !user || !params.orderId) return null;
    return doc(firestore, 'users', user.uid, 'orders', params.orderId);
  }, [firestore, user, params.orderId]);

  const { data: order, isLoading: isOrderLoading } = useDoc<Order>(orderDocRef);

  const itemsQuery = useMemoFirebase(() => {
    if (!firestore || !user || !params.orderId) return null;
    return collection(firestore, 'users', user.uid, 'orders', params.orderId, 'items');
  }, [firestore, user, params.orderId]);

  const { data: items, isLoading: isItemsLoading } = useCollection<OrderItem>(itemsQuery);

  if (isOrderLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Skeleton className="h-10 w-48 mb-8" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Order not found</h2>
        <Button onClick={() => router.back()} className="mt-4">Go Back</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <Button onClick={() => router.back()} variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to My Orders
        </Button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-headline text-3xl font-bold">Order Details</h1>
            <p className="text-muted-foreground font-mono">#{order.id}</p>
          </div>
          <Badge className="text-lg py-1 px-4 h-fit w-fit" variant={order.status === 'Cancelled' ? 'destructive' : 'default'}>
            {order.status}
          </Badge>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Package className="h-5 w-5" /> Items
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isItemsLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                  </div>
                ) : items && items.length > 0 ? (
                  items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="relative h-20 w-20 rounded-md overflow-hidden border flex-shrink-0">
                        <Image src={item.productImageUrl} alt={item.productName} fill className="object-cover" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-semibold text-lg">{item.productName}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-lg">₹{(item.priceAtPurchase * item.quantity).toFixed(2)}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground italic">No items found for this order.</p>
                )}
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MapPin className="h-5 w-5" /> Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{order.shippingAddress}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5" /> Payment Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Reference:</p>
                  <p className="font-medium">{order.paymentConfirmationDetails}</p>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex justify-between mb-1">
                      <span className="text-muted-foreground text-sm">Subtotal</span>
                      <span className="font-medium text-sm">₹{(order.totalAmount + (order.discountAmount || 0)).toFixed(2)}</span>
                    </div>
                    {order.discountAmount && order.discountAmount > 0 && (
                      <div className="flex justify-between mb-1 text-green-600">
                        <span className="text-sm">Discount ({order.appliedCoupon})</span>
                        <span className="font-medium text-sm">-₹{order.discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between mt-2 pt-2 border-t">
                      <span className="font-bold">Total</span>
                      <span className="font-bold text-lg">₹{order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5" /> History
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative pl-6 border-l-2 border-primary/20 space-y-6 py-2">
                  <div className="relative">
                    <div className="absolute -left-[29px] h-3 w-3 rounded-full bg-primary border-4 border-background" />
                    <p className="text-sm font-bold">Order Placed</p>
                    <p className="text-xs text-muted-foreground">
                      {order.orderDate ? format(order.orderDate.toDate(), 'PPP p') : 'N/A'}
                    </p>
                  </div>
                  {order.status !== 'Pending' && (
                    <div className="relative">
                      <div className="absolute -left-[29px] h-3 w-3 rounded-full bg-primary border-4 border-background" />
                      <p className="text-sm font-bold">Status Updated: {order.status}</p>
                      <p className="text-xs text-muted-foreground">Your order is currently {order.status.toLowerCase()}.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <p className="text-sm opacity-80 mb-4">Need help with this order?</p>
                <Button variant="secondary" className="w-full" asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
