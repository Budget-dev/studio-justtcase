'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export default function OrdersPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Orders</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Manage Orders</CardTitle>
          <CardDescription>This section is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                <ShoppingCart className="h-16 w-16 mb-4"/>
                <p className="text-lg">Order management functionality will be available here soon.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
