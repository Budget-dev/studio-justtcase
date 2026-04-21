'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/context/product-context';
import ProductCard from '@/components/store/product-card';
import { ArrowRight, Star, Check } from 'lucide-react';

const HomePage = () => {
  const { products } = useProducts();
  
  const brands = [...new Set(products.map(p => p.category))].sort();

  const premiumFeatures = [
    "Military-Grade Drop Protection",
    "Ultra-Slim 0.8mm Profile",
    "Anti-Scratch Matte Finish",
    "Wireless Charging Compatible",
    "100% Genuine Materials"
  ];

  return (
    <div className="animate-in fade-in-50 duration-500">
      {/* Hero Section */}
      <section className="bg-card">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
                <Image
                src="https://picsum.photos/seed/hero-case/800/800"
                alt="Phone case"
                width={800}
                height={800}
                className="rounded-lg"
                priority
                />
            </div>
            <div className="order-1 lg:order-2">
                 <div className="grid md:grid-cols-5 gap-8">
                    <div className="md:col-span-3">
                        <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold">
                            Cases. <br /> Built for <br /> Perfection.
                        </h1>
                        <p className="mt-4 max-w-md text-muted-foreground">
                            Ultra-slim. Drop-proof. Style-first. Made for people who demand more from their everyday carry.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Button asChild size="lg" className="font-bold group">
                                <Link href="/products">
                                Shop Now <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                             <Button asChild size="lg" variant="outline" className="font-bold">
                                <Link href="/products">
                                View Collection
                                </Link>
                            </Button>
                        </div>
                        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="flex gap-0.5 text-yellow-500">
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                                <Star className="h-4 w-4 fill-current" />
                            </div>
                            <span>Trusted by 50,000+ customers across India</span>
                        </div>
                    </div>
                    <div className="md:col-span-2 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg">
                        <h3 className="font-bold text-2xl">JustCase.in</h3>
                        <p className="text-sm text-primary-foreground/80 mt-1">We Give Premium</p>
                        <ul className="space-y-3 mt-6">
                            {premiumFeatures.map(feature => (
                                <li key={feature} className="flex items-center gap-2 text-sm">
                                    <Check className="h-4 w-4 text-accent" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <Button className="w-full mt-6 bg-accent text-accent-foreground hover:bg-accent/90 font-bold">Free Shipping All India</Button>
                    </div>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {brands.map((brand) => (
        <section key={brand} className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">{brand} Cases</h2>
              <Button asChild variant="outline" className="font-bold group">
                <Link href="/products">
                  View All <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products
                .filter(p => p.category === brand)
                .slice(0, 4)
                .map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default HomePage;
