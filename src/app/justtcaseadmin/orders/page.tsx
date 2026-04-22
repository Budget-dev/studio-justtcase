'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collectionGroup, query, orderBy, doc, updateDoc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import type { Order } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const statusColors: { [key in Order['status']]: string } = {
  Pending: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30',
  Confirmed: 'bg-blue-500/20 text-blue-700 border-blue-500/30',
  Shipped: 'bg-indigo-500/20 text-indigo-700 border-indigo-500/30',
  Delivered: 'bg-green-500/20 text-green-700 border-green-500/30',
  Cancelled: 'bg-red-500/20 text-red-700 border-red-500/30',
  Returned: 'bg-gray-500/20 text-gray-700 border-gray-500/30',
};

const OrderStatusSelector = ({ order }: { order: Order }) => {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (newStatus: Order['status']) => {
    if (!firestore) return;
    setIsUpdating(true);
    const orderDocRef = doc(firestore, 'users', order.userId, 'orders', order.id);
    try {
      await updateDoc(orderDocRef, { status: newStatus });
      toast({ title: 'Status Updated', description: `Order ${order.id} is now ${newStatus}.` });
    } catch (error) {
      console.error("Failed to update status:", error);
      toast({ variant: 'destructive', title: 'Update Failed', description: 'Could not update order status.' });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Select onValueChange={handleStatusChange} defaultValue={order.status} disabled={isUpdating}>
      <SelectTrigger className="w-32 h-8 text-xs">
        <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
        {Object.keys(statusColors).map(status => (
          <SelectItem key={status} value={status}>{status}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default function OrdersPage() {
  const firestore = useFirestore();
  
  const ordersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collectionGroup(firestore, 'orders'), orderBy('orderDate', 'desc'));
  }, [firestore]);

  const { data: orders, isLoading } = useCollection<Order>(ordersQuery);

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Orders</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Manage Orders</CardTitle>
          <CardDescription>View and manage all customer orders.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="hidden sm:table-cell">Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-8 w-40" /></TableCell>
                    <TableCell className="hidden md:table-cell"><Skeleton className="h-8 w-24" /></TableCell>
                    <TableCell className="hidden sm:table-cell"><Skeleton className="h-8 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-28" /></TableCell>
                  </TableRow>
                ))
              ) : orders && orders.length > 0 ? (
                orders.map(order => (
                  <TableRow key={order.id}>
                    <TableCell>
                      <div className="font-medium">{order.userEmail}</div>
                      <div className="text-xs text-muted-foreground">{order.id}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {order.orderDate ? format(order.orderDate.toDate(), 'PPP') : 'N/A'}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell font-medium">₹{order.totalAmount.toFixed(2)}</TableCell>
                    <TableCell>
                      <OrderStatusSelector order={order} />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
