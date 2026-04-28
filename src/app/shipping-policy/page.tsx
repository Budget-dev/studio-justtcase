import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Truck } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
            <CardHeader>
                <div className="text-center">
                    <Truck className="h-12 w-12 text-primary mx-auto mb-4"/>
                    <CardTitle className="font-headline text-4xl md:text-5xl font-bold">Shipping Policy</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground prose dark:prose-invert max-w-none">
                <p>Last updated: April 28, 2026</p>
                <p>We are committed to getting your order to you as quickly as possible. We are proud to offer shipping across India.</p>
                
                <h3 className="font-headline text-2xl font-bold text-foreground">Shipping Rates & Delivery Estimates</h3>
                <p>Shipping charges for your order will be calculated and displayed at checkout.</p>
                <ul>
                    <li><strong>Standard Shipping (Free):</strong> Typically arrives in 3-5 business days.</li>
                    <li><strong>Expedited Shipping:</strong> Typically arrives in 1-2 business days (available for an additional fee).</li>
                </ul>
                <p>Delivery delays can occasionally occur. We are not responsible for delays caused by the courier service or postal authorities.</p>

                <h3 className="font-headline text-2xl font-bold text-foreground">Shipment Confirmation & Order Tracking</h3>
                <p>You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>

                <h3 className="font-headline text-2xl font-bold text-foreground">Damages</h3>
                <p>Justtcase is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact the shipment carrier to file a claim.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
