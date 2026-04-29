'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/context/product-context';
import ProductCard from '@/components/store/product-card';
import { ArrowRight, Shield, Headphones, HardDrive, Home as HomeIcon, TicketPercent } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { Product } from '@/lib/types';

const ProductSection = ({ title, products, viewAllLink = "/products" }: { title: string, products: Product[], viewAllLink?: string }) => {
    if (products.length === 0) return null;

    return (
        <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">{title}</h2>
                    <Button asChild variant="outline" className="font-bold group">
                        <Link href={viewAllLink}>
                            View All <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const HomePage = () => {
  const { products } = useProducts();
  
  const banners = [
    "https://res.cloudinary.com/di9vo2r12/image/upload/v1776773150/c336a1a4-9d28-400f-b32d-5bacefea6158_gixjy6.png",
    "https://res.cloudinary.com/di9vo2r12/image/upload/q_auto/f_auto/v1776774472/ChatGPT_Image_Apr_21_2026_05_56_22_PM_dkavdu.png",
    "https://res.cloudinary.com/di9vo2r12/image/upload/q_auto/f_auto/v1776774580/ChatGPT_Image_Apr_21_2026_05_59_23_PM_j2reqy.png"
  ];

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  const categoryNav = [
      { name: 'For You', icon: HomeIcon, href: '/' },
      { name: 'Protection', icon: Shield, href: '/products/view/protection' },
      { name: 'Sound', icon: Headphones, href: '/products/view/sound' },
      { name: 'Gadgets', icon: HardDrive, href: '/products/view/gadgets' },
      { name: 'Deals', icon: TicketPercent, href: '/products' },
  ];

  const [isSticky, setIsSticky] = useState(false);
  const [activeCategory, setActiveCategory] = useState('For You');
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The main header has a height of 64px (h-16).
    const rootMargin = '-64px 0px 0px 0px';
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting);
      },
      { rootMargin, threshold: 1.0 }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) {
        observer.unobserve(currentSentinel);
      }
    };
  }, []);

  const featuredProducts = products.slice(0, 4);

  const protectionTypes = ['cases', 'tempered glasses', 'camera lens', 'straps', 'pop sockets'];
  const soundTypes = ['tws', 'neckbands', 'mini speakers', 'speakers', 'sound bars'];

  const protectionProducts = products.filter(p => p.type && protectionTypes.includes(p.type.toLowerCase())).slice(0, 4);
  const soundProducts = products.filter(p => p.type && soundTypes.includes(p.type.toLowerCase())).slice(0, 4);
  const gadgetProducts = products.filter(p => p.type && !protectionTypes.includes(p.type.toLowerCase()) && !soundTypes.includes(p.type.toLowerCase())).slice(0, 4);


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

      {/* Sentinel for IntersectionObserver. Sits right above the category section. */}
      <div ref={sentinelRef} className="h-px -mt-px"></div>
      
      {/* Placeholder to prevent content jump */}
      {isSticky && <div className="h-24" />}

      {/* Category Section */}
      <section id="category-nav" className={cn(
          "bg-background border-b transition-shadow duration-300",
          isSticky ? 'fixed top-16 left-0 right-0 z-40 shadow-md' : 'relative'
      )}>
        <div className={cn(
            "container mx-auto flex items-stretch transition-all duration-300 no-scrollbar",
            isSticky ? 'h-12 justify-start overflow-x-auto' : 'h-24 justify-around'
        )}>
            {categoryNav.map((item) => {
                const isActive = activeCategory === item.name;
                return (
                    <Link 
                        key={item.name} 
                        href={item.href}
                        onClick={() => setActiveCategory(item.name)}
                        className={cn(
                            'group relative flex items-center justify-center text-center transition-colors h-full shrink-0',
                            isSticky ? 'px-5' : 'w-24 flex-col gap-1'
                        )}
                    >
                       <div className={cn(
                            "flex items-center justify-center rounded-lg transition-all",
                            isSticky ? 'hidden' : 'h-10 w-10 mb-1'
                        )}>
                            <item.icon className={cn(
                                "h-6 w-6 transition-all",
                                isActive ? "text-accent" : "text-muted-foreground group-hover:text-accent"
                            )} strokeWidth={isActive ? 2 : 1.5} />
                        </div>
                        <span className={cn(
                            "font-semibold transition-all",
                            isActive ? "text-accent" : "text-muted-foreground group-hover:text-accent",
                            isSticky ? 'text-sm' : 'text-xs'
                        )}>{item.name}</span>
                         <div className={cn(
                             "absolute bottom-0 h-1 rounded-full bg-accent transition-all duration-300",
                             isActive ? (isSticky ? "w-full" : "w-8") : "w-0"
                          )}></div>
                    </Link>
                );
            })}
        </div>
      </section>
      
      <main>
          <ProductSection title="For You" products={featuredProducts} />
          <ProductSection title="Top in Protection" products={protectionProducts} viewAllLink="/products/view/protection" />
          <ProductSection title="Latest in Sound" products={soundProducts} viewAllLink="/products/view/sound" />
          <ProductSection title="Essential Gadgets" products={gadgetProducts} viewAllLink="/products/view/gadgets" />
      </main>

    </div>
  );
};

export default HomePage;
