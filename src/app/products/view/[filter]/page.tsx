'use client';

import { useParams } from 'next/navigation';
import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';
import { CompatibilityFilter } from '@/components/store/compatibility-filter';
import type { Product } from '@/lib/types';
import { PackageOpen } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const categoryConfig = {
  protection: {
    title: 'Protection',
    description: 'Shield your device with our premium collection of cases, screen protectors, and more.',
    subcategories: ['All', 'Cases', 'Tempered Glasses', 'Camera Lens', 'Straps', 'Pop Sockets'],
  },
  sound: {
    title: 'Sound',
    description: 'Immerse yourself in crystal-clear audio with our range of TWS, speakers, and neckbands.',
    subcategories: ['All', 'TWS', 'Neckbands', 'Mini Speakers', 'Speakers', 'Sound Bars'],
  },
  gadgets: {
    title: 'Gadgets',
    description: 'Explore our essential gadgets to complement your digital lifestyle.',
    subcategories: [],
  }
};

const getCategoryFromType = (type: string | undefined): 'protection' | 'sound' | 'gadgets' => {
  if (!type) return 'gadgets';
  const lowerType = type.toLowerCase();
  const protectionTypes = ['cases', 'tempered glasses', 'camera lens', 'straps', 'pop sockets'];
  if (protectionTypes.includes(lowerType)) {
    return 'protection';
  }
  const soundTypes = ['tws', 'neckbands', 'mini speakers', 'speakers', 'sound bars'];
  if (soundTypes.includes(lowerType)) {
    return 'sound';
  }
  return 'gadgets';
};

export default function FilteredProductsPage() {
  const params = useParams<{ filter: string }>();
  const { products } = useProducts();
  
  const mainCategory = params.filter ? decodeURIComponent(params.filter as string) : 'protection';
  const config = categoryConfig[mainCategory as keyof typeof categoryConfig] || categoryConfig.gadgets;
  
  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);
  
  const filteredProducts = useMemo(() => {
    let categoryProducts = products.filter(p => {
        const productMainCategory = getCategoryFromType(p.type);
        return productMainCategory === mainCategory;
    });

    // Apply subcategory filter
    if (activeSubcategory !== 'All') {
      categoryProducts = categoryProducts.filter(p => p.type?.toLowerCase() === activeSubcategory.toLowerCase());
    }

    // Apply device compatibility filter
    if (selectedDevice) {
        categoryProducts = categoryProducts.filter(p => 
            p.compatibleModels?.includes(selectedDevice) || 
            !p.compatibleModels || 
            p.compatibleModels.length === 0
        );
    }

    return categoryProducts;
  }, [products, mainCategory, activeSubcategory, selectedDevice]);

  const groupedProducts = useMemo(() => {
    const groups: { [key: string]: Product[] } = {};
    filteredProducts.forEach(product => {
      const brand = product.category || 'Other';
      if (!groups[brand]) groups[brand] = [];
      groups[brand].push(product);
    });
    return groups;
  }, [filteredProducts]);

  useEffect(() => {
    setActiveSubcategory('All');
  }, [mainCategory]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="container mx-auto px-4 pt-12">
        <div className="text-center mb-10">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">{config.title}</h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            {config.description}
          </p>
        </div>
        
        <CompatibilityFilter 
          className="mb-8" 
          selectedModel={selectedDevice} 
          onFilterChange={setSelectedDevice} 
        />
      </div>

      {config.subcategories.length > 0 && (
          <div className="sticky top-16 bg-background/80 backdrop-blur-sm z-30 w-full border-b">
              <div className="container mx-auto">
                  <div className="flex items-center justify-start md:justify-center space-x-2 md:space-x-4 overflow-x-auto no-scrollbar py-3">
                      {config.subcategories.map(sub => (
                          <button 
                              key={sub}
                              onClick={() => setActiveSubcategory(sub)}
                              className={cn(
                                  "px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap",
                                  activeSubcategory.toLowerCase() === sub.toLowerCase() 
                                      ? 'bg-primary text-primary-foreground shadow-sm' 
                                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                              )}
                          >
                              {sub === 'TWS' ? sub : sub.replace(/\b\w/g, l => l.toUpperCase())}
                          </button>
                      ))}
                  </div>
              </div>
          </div>
      )}
      
      <main className="container mx-auto px-4 py-8">
        {filteredProducts.length > 0 ? (
          <div className="space-y-12 animate-in fade-in-50 duration-300">
            {Object.entries(groupedProducts).map(([brand, brandProducts]) => (
              <div key={brand} className="space-y-6">
                <div className="flex items-center gap-4">
                  <h2 className="font-headline text-2xl font-bold text-foreground shrink-0">{brand}</h2>
                  <Separator className="flex-grow" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                  {brandProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-16 flex flex-col items-center col-span-full">
            <PackageOpen className="mx-auto h-24 w-24 text-muted-foreground/50" />
            <h2 className="mt-6 text-2xl font-semibold">No Products Found</h2>
            <p className="mt-2 text-muted-foreground">
              There are currently no products for "{selectedDevice || activeSubcategory}" in {config.title}.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
