
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { format } from 'date-fns';
import { ShoppingBag, ChevronRight, PackageOpen } from 'lucide-react';
import type { Order } from '@/lib/types';

const statusColors: { [key in Order['status']]: string } = {
  Pending: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  Confirmed: 'bg-blue-500/20 text-blue-700 border-blue-500/30',
  Shipped: 'bg-indigo-500/20 text-indigo-700 border-indigo-500/30',
  Delivered: 'bg-green-500/20 text-green-700 border-green-500/30',
  Cancelled: 'bg-red-500/20 text-red-700 border-red-500/30',
  Returned: 'bg-gray-500/20 text-gray-700 border-gray-500/30',
};

export default function MyOrdersPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const ordersQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'users', user.uid, 'orders'), orderBy('orderDate', 'desc'));
  }, [firestore, user]);

  const { data: orders, isLoading } = useCollection<Order>(ordersQuery);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl font-bold mb-8">My Orders</h1>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <ShoppingBag className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-4xl font-bold">My Orders</h1>
        </div>

        {orders && orders.length > 0 ? (
          <div className="grid gap-6">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <CardHeader className="bg-muted/30 pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Order ID</p>
                      <p className="font-mono text-sm">{order.id}</p>
                    </div>
                    <div className="text-right sm:text-left">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Date Placed</p>
                      <p className="text-sm">{order.orderDate ? format(order.orderDate.toDate(), 'PPP') : 'N/A'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Total Amount</p>
                      <p className="font-bold text-lg">₹{order.totalAmount.toFixed(2)}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={statusColors[order.status]}>
                      {order.status}
                    </Badge>
                  </div>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/account/orders/${order.id}`}>
                      View Details <ChevronRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-lg border-2 border-dashed">
            <PackageOpen className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h2 className="text-2xl font-bold">No orders yet</h2>
            <p className="text-muted-foreground mt-2 mb-6">You haven't placed any orders with Justtcase yet.</p>
            <Button asChild size="lg">
              <Link href="/products">Start Shopping</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
