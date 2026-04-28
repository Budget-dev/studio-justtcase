import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-4xl md:text-5xl font-bold">Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-muted-foreground prose dark:prose-invert max-w-none">
            <p>Last updated: April 28, 2026</p>
            <p>
              Justtcase Commerce ("us", "we", or "our") operates the Justtcase website (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data. We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy.
            </p>

            <h3 className="font-headline text-2xl font-bold text-foreground">Information Collection and Use</h3>
            <p>
              We collect several different types of information for various purposes to provide and improve our Service to you. This includes:
            </p>
            <ul>
              <li><strong>Personal Data:</strong> While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). This may include, but is not limited to: email address, name, phone number, and address.</li>
              <li><strong>Usage Data:</strong> We may also collect information on how the Service is accessed and used ("Usage Data").</li>
              <li><strong>Tracking & Cookies Data:</strong> We use cookies and similar tracking technologies to track the activity on our Service and hold certain information.</li>
            </ul>

            <h3 className="font-headline text-2xl font-bold text-foreground">Use of Data</h3>
            <p>Justtcase uses the collected data for various purposes:</p>
            <ul>
              <li>To provide and maintain the Service</li>
              <li>To notify you about changes to our Service</li>
              <li>To provide customer care and support</li>
              <li>To provide analysis or valuable information so that we can improve the Service</li>
              <li>To monitor the usage of the Service</li>
              <li>To detect, prevent and address technical issues</li>
            </ul>

            <h3 className="font-headline text-2xl font-bold text-foreground">Governing Law</h3>
            <p>
              This Privacy Policy is governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
