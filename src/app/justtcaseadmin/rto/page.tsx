'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeftRight } from "lucide-react";

export default function RTOPage() {
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Return to Origin (RTO)</h1>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Manage RTOs</CardTitle>
          <CardDescription>This section is under construction.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                <ArrowLeftRight className="h-16 w-16 mb-4"/>
                <p className="text-lg">RTO management functionality will be available here soon.</p>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
