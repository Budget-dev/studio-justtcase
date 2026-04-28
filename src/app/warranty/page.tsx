import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';

export default function WarrantyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <ShieldCheck className="h-12 w-12 text-primary mx-auto mb-4"/>
            <CardTitle className="font-headline text-4xl md:text-5xl font-bold">Warranty / Guarantee</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground prose dark:prose-invert max-w-none">
            <p>Last updated: April 28, 2026</p>
            <p>Justtcase stands behind the quality of its products. We offer a limited warranty on our products against defects in materials and workmanship.</p>
            
            <h3 className="font-headline text-2xl font-bold text-foreground">Warranty Period</h3>
            <p>Most of our electronic products come with a <strong>6-month limited warranty</strong> from the date of purchase. For specific warranty information about a product, please refer to the product's detail page or contact our support team.</p>
            <p>This warranty is non-transferable and applies only to the original purchaser.</p>

            <h3 className="font-headline text-2xl font-bold text-foreground">What is Covered?</h3>
            <p>This warranty covers manufacturing defects. If a product fails due to a manufacturing defect, we will repair the product without charge, or replace it, at our discretion.</p>

            <h3 className="font-headline text-2xl font-bold text-foreground">What is Not Covered?</h3>
            <p>The warranty does not cover any damage caused by accident, improper care, negligence, normal wear and tear, or the natural breakdown of colors and materials over extended time and use.</p>
          
            <h3 className="font-headline text-2xl font-bold text-foreground">How to Make a Claim</h3>
            <p>To make a warranty claim, please contact our support team at <a href="mailto:support@justcase.com" className="text-primary underline">support@justcase.com</a> with your proof of purchase and a description and photos of the issue.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
