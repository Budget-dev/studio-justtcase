import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">About JustCase</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            We believe that the best products are born from a passion for quality and an obsession with detail. JustCase started with a simple idea: to create phone accessories that we would want to use ourselves.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-headline text-3xl font-bold">Our Philosophy</h2>
          <p className="mt-4 text-muted-foreground">
            That means premium materials, thoughtful design, and protection you can trust. From our design studio to your pocket, every product is a testament to our commitment to excellence. We're a team of designers, engineers, and tech enthusiasts dedicated to perfecting the everyday carry.
          </p>
           <p className="mt-4 text-muted-foreground">
            We source only the finest materials and subject our products to rigorous testing to ensure they not only look great but also stand the test of time. Your trust is our priority, and we're committed to delivering a product that you'll love.
          </p>
        </div>
        <div className="aspect-video relative rounded-lg overflow-hidden shadow-lg">
           <Image
            src="https://picsum.photos/seed/about/800/600"
            alt="Our Team at work"
            data-ai-hint="team work office"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
