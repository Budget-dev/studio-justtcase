import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsConditionsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-4xl md:text-5xl font-bold">Terms & Conditions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground prose dark:prose-invert max-w-none">
             <p>Last updated: April 28, 2026</p>
            <p>
              Please read these terms and conditions carefully before using Our Service.
            </p>

            <h3 className="font-headline text-2xl font-bold text-foreground">Interpretation and Definitions</h3>
            <p>
             The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
            </p>
            
            <h3 className="font-headline text-2xl font-bold text-foreground">Acknowledgment</h3>
            <p>
              These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
            </p>
            <p>
              Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
            </p>

            <h3 className="font-headline text-2xl font-bold text-foreground">Placing Orders for Goods</h3>
            <p>
              By placing an Order for Goods through the Service, You warrant that You are legally capable of entering into binding contracts.
            </p>

            <h3 className="font-headline text-2xl font-bold text-foreground">Intellectual Property</h3>
            <p>
             The Service and its original content, features and functionality are and will remain the exclusive property of the Company and its licensors.
            </p>

             <h3 className="font-headline text-2xl font-bold text-foreground">Governing Law</h3>
            <p>
              The laws of India, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service.
            </p>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
