import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck, Undo2 } from 'lucide-react';

export default function ShippingReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Shipping & Returns</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Everything you need to know about our shipping process and how to make a return.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Truck className="h-8 w-8 text-primary"/>
                    <CardTitle className="font-headline text-3xl">Shipping Policy</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
                <p>We are proud to offer free standard shipping on all orders across India. No minimum purchase required!</p>
                <p><strong>Standard Shipping:</strong> 3-5 business days.</p>
                <p><strong>Expedited Shipping:</strong> 1-2 business days (available for an additional fee at checkout).</p>
                <p>Once your order is placed, you will receive a confirmation email. As soon as your order ships, you will receive another email with your tracking number.</p>
            </CardContent>
        </Card>
        <Card>
             <CardHeader>
                <div className="flex items-center gap-4">
                    <Undo2 className="h-8 w-8 text-primary"/>
                    <CardTitle className="font-headline text-3xl">Return Policy</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
                <p>Your satisfaction is our priority. If you're not completely happy with your purchase, you can return it within <strong>30 days</strong> of the delivery date for a full refund or exchange.</p>
                <p>To be eligible for a return, your item must be in the same condition that you received it, unused, and in its original packaging.</p>
                <p>To initiate a return, please contact our support team at <a href="mailto:support@justcase.com" className="text-primary underline">support@justcase.com</a> with your order number.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
