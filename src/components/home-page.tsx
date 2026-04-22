'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/context/product-context';
import ProductCard from '@/components/store/product-card';
import { ArrowRight, Shield, Volume2, Cpu } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import React from 'react';
import { Card } from '@/components/ui/card';

const HomePage = () => {
  const { products } = useProducts();
  
  const brands = [...new Set(products.map(p => p.category))].sort();

  const banners = [
    "https://res.cloudinary.com/di9vo2r12/image/upload/v1776773150/c336a1a4-9d28-400f-b32d-5bacefea6158_gixjy6.png",
    "https://res.cloudinary.com/di9vo2r12/image/upload/q_auto/f_auto/v1776774472/ChatGPT_Image_Apr_21_2026_05_56_22_PM_dkavdu.png",
    "https://res.cloudinary.com/di9vo2r12/image/upload/q_auto/f_auto/v1776774580/ChatGPT_Image_Apr_21_2026_05_59_23_PM_j2reqy.png"
  ];

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <div className="animate-in fade-in-50 duration-500">
      {/* Banner Section */}
      <section className="w-full pt-4">
        <div className="container mx-auto px-0 md:px-4">
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{
              loop: true,
            }}
          >
            <CarouselContent>
              {banners.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="relative aspect-[19/6] w-full md:rounded-lg overflow-hidden">
                    <Image
                      src={src}
                      alt={`Justtcase Banner ${index + 1}`}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Category Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <Link href="/products" className="group">
                <Card className="p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                    <Shield className="h-12 w-12 text-primary" />
                    <h3 className="mt-4 font-headline text-2xl font-bold">Protection</h3>
                    <p className="mt-1 text-muted-foreground text-sm">Cases, Guards & More</p>
                </Card>
            </Link>
            <Link href="/products" className="group">
                <Card className="p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                    <Volume2 className="h-12 w-12 text-primary" />
                    <h3 className="mt-4 font-headline text-2xl font-bold">Sound</h3>
                    <p className="mt-1 text-muted-foreground text-sm">Speakers, Earbuds & More</p>
                </Card>
            </Link>
            <Link href="/products" className="group">
                <Card className="p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-2 border-transparent hover:border-primary">
                    <Cpu className="h-12 w-12 text-primary" />
                    <h3 className="mt-4 font-headline text-2xl font-bold">Other Gadgets</h3>
                    <p className="mt-1 text-muted-foreground text-sm">Chargers, Cables & More</p>
                </Card>
            </Link>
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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {products
                .filter(p => p.category === brand)
                .slice(0, 2)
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
