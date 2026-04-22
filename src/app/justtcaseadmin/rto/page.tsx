'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collectionGroup, query, where, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Order } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { ArrowLeftRight } from 'lucide-react';

export default function RTOPage() {
  const firestore = useFirestore();
  
  const rtoQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collectionGroup(firestore, 'orders'), 
      where('status', '==', 'Returned'),
      orderBy('orderDate', 'desc')
    );
  }, [firestore]);

  const { data: rtoOrders, isLoading } = useCollection<Order>(rtoQuery);

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Return to Origin (RTO)</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Returned Orders</CardTitle>
          <CardDescription>A list of all orders that have been marked as "Returned".</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Return Date</TableHead>
                <TableHead className="hidden sm:table-cell">Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-8 w-40" /></TableCell>
                    <TableCell className="hidden md:table-cell"><Skeleton className="h-8 w-24" /></TableCell>
                    <TableCell className="hidden sm:table-cell"><Skeleton className="h-8 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-28" /></TableCell>
                  </TableRow>
                ))
              ) : rtoOrders && rtoOrders.length > 0 ? (
                rtoOrders.map(order => (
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
                      <Badge variant="outline" className="text-gray-700 border-gray-500/50">
                        <ArrowLeftRight className="mr-2 h-3 w-3" />
                        Returned
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No returned orders found.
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
