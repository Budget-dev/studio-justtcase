'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/context/product-context';
import ProductCard from '@/components/store/product-card';
import { ArrowRight, Wand2 } from 'lucide-react';

const HomePage = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="animate-in fade-in-50 duration-500">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full text-primary-foreground">
        <Image
          src="https://picsum.photos/seed/101/1600/900"
          alt="Stylish phone case in a vibrant setting"
          data-ai-hint="phone case"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-primary/40 bg-gradient-to-t from-primary/70 to-transparent" />
        <div className="relative h-full flex flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg">
            Style Meets Protection
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl drop-shadow">
            Discover the perfect case that reflects you. Premium quality, unbeatable style.
          </p>
          <Button asChild size="lg" className="mt-8 font-bold text-lg group">
            <Link href="/products">
              Shop All Products <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Featured Collection</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            Handpicked for you. Explore our most popular cases and accessories.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommender CTA */}
      <section className="bg-card">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-primary text-primary-foreground rounded-lg p-8 md:p-12 shadow-xl">
            <div className="text-center md:text-left">
              <h3 className="font-headline text-3xl md:text-4xl font-bold">Can't Decide?</h3>
              <p className="mt-2 text-primary-foreground/80 max-w-lg">
                Let our AI find the perfect match for your phone and style in seconds.
              </p>
            </div>
            <Button asChild variant="secondary" size="lg" className="font-bold text-lg group shrink-0">
              <Link href="/ai-recommender">
                <Wand2 className="mr-2 h-6 w-6" /> Try Our AI Tool
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
