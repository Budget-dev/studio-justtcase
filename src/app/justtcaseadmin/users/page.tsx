'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function UsersPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Customers</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Manage Customers</CardTitle>
          <CardDescription>This section is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                <Users className="h-16 w-16 mb-4"/>
                <p className="text-lg">Customer and user detail management will be available here soon.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
