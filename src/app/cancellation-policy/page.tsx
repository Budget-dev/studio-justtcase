import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ban } from 'lucide-react';

export default function CancellationPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <Ban className="h-12 w-12 text-primary mx-auto mb-4"/>
            <CardTitle className="font-headline text-4xl md:text-5xl font-bold">Cancellation Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground prose dark:prose-invert max-w-none">
            <p>Last updated: April 28, 2026</p>
            <p>At Justtcase, we understand that sometimes you may need to cancel an order. Our cancellation policy is designed to be as fair as possible.</p>
            
            <h3 className="font-headline text-2xl font-bold text-foreground">Cancellation Window</h3>
            <p>You can cancel your order for a full refund at any time <strong>before the order has been shipped</strong>. Our orders are typically processed and shipped within 24 hours.</p>
            <p>Once an order has been shipped, it cannot be cancelled. In this case, you will need to follow our <a href="/refund-return-policy" className="text-primary underline">Refund & Return Policy</a> to return the item once you receive it.</p>

            <h3 className="font-headline text-2xl font-bold text-foreground">How to Cancel an Order</h3>
            <p>To cancel your order, please contact us immediately at <a href="mailto:support@justcase.com" className="text-primary underline">support@justcase.com</a> with your order number and "Order Cancellation" in the subject line. We will do our best to accommodate your request.</p>
          
            <h3 className="font-headline text-2xl font-bold text-foreground">Refunds for Cancellations</h3>
            <p>If your cancellation is successful, you will be automatically refunded on your original payment method within 5-7 business days.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
