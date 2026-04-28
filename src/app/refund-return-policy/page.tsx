import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Undo2 } from 'lucide-react';

export default function RefundReturnPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <div className="text-center">
              <Undo2 className="h-12 w-12 text-primary mx-auto mb-4"/>
              <CardTitle className="font-headline text-4xl md:text-5xl font-bold">Refund & Return Policy</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground prose dark:prose-invert max-w-none">
            <p>Last updated: April 28, 2026</p>
            <p>Your satisfaction is our priority. If you're not completely happy with your purchase, you can return it within <strong>30 days</strong> of the delivery date for a full refund or exchange.</p>
            
            <h3 className="font-headline text-2xl font-bold text-foreground">Eligibility for Returns</h3>
            <p>To be eligible for a return, your item must be:</p>
            <ul>
                <li>In the same condition that you received it.</li>
                <li>Unused, with tags, and in its original packaging.</li>
                <li>Accompanied by the receipt or proof of purchase.</li>
            </ul>
            <p>Certain types of items cannot be returned, like perishable goods, custom products (such as special orders or personalized items), and personal care goods (such as beauty products). Please get in touch if you have questions or concerns about your specific item.</p>

            <h3 className="font-headline text-2xl font-bold text-foreground">How to Initiate a Return</h3>
            <p>To start a return, please contact our support team at <a href="mailto:support@justcase.com" className="text-primary underline">support@justcase.com</a> with your order number and the reason for the return. If your return is accepted, we’ll send you instructions on how and where to send your package. Items sent back to us without first requesting a return will not be accepted.</p>
          
            <h3 className="font-headline text-2xl font-bold text-foreground">Refunds</h3>
            <p>We will notify you once we’ve received and inspected your return, and let you know if the refund was approved or not. If approved, you’ll be automatically refunded on your original payment method within 10 business days. Please remember it can take some time for your bank or credit card company to process and post the refund too.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
