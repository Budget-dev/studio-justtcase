import { Button } from '@/components/ui/button';
import { Download, Mail } from 'lucide-react';
import Image from 'next/image';

export default function PressPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Press & Media</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Welcome to the JustCase press room. Here you'll find the latest news, media assets, and contact information for press inquiries.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
        <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg order-2 md:order-1">
           <Image
            src="https://picsum.photos/seed/press/800/600"
            alt="Media event"
            data-ai-hint="media press event"
            fill
            className="object-cover"
          />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="font-headline text-3xl font-bold">Get In Touch</h2>
          <p className="mt-4 text-muted-foreground">
            For all media and press inquiries, please contact our public relations team. We're happy to provide you with information about our products, brand, and upcoming releases.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
             <Button size="lg" asChild>
                <a href="mailto:press@justcase.com">
                    <Mail className="mr-2 h-5 w-5" />
                    Contact PR
                </a>
            </Button>
            <Button size="lg" variant="outline">
              <Download className="mr-2 h-5 w-5" />
              Download Press Kit
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
