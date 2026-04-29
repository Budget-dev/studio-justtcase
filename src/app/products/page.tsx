'use client';

import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from '@/lib/types';
import { PackageOpen } from 'lucide-react';

const ProductGrid = ({ products }: { products: Product[] }) => {
    if (products.length === 0) {
        return (
            <div className="text-center mt-16 flex flex-col items-center col-span-full">
                <PackageOpen className="mx-auto h-24 w-24 text-muted-foreground/50" />
                <h2 className="mt-6 text-2xl font-semibold">No Products Found</h2>
                <p className="mt-2 text-muted-foreground">
                    There are currently no products available in this category.
                </p>
            </div>
        );
    }

    return (
        <>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </>
    );
};

const productTabs = [
  { value: 'all', label: 'All' },
  { value: 'cases', label: 'Cases' },
  { value: 'tempered-glasses', label: 'Tempered Glass' },
  { value: 'tws', label: 'TWS' },
  { value: 'speakers', label: 'Speakers' },
  { value: 'gadgets', label: 'Gadgets' },
];

export default function ProductsPage() {
  const { products } = useProducts();

  const getProductsForTab = (tabValue: string): Product[] => {
    const protectionTypes = ['cases', 'tempered glasses', 'camera lens', 'straps', 'pop sockets'];
    const soundTypes = ['tws', 'neckbands', 'mini speakers', 'speakers', 'sound bars'];
    const lowerCaseValue = tabValue.toLowerCase().replace(/-/g, ' ');

    if (lowerCaseValue === 'all') {
      return products;
    }
    if (lowerCaseValue === 'gadgets') {
      return products.filter(p => p.type && !protectionTypes.includes(p.type.toLowerCase()) && !soundTypes.includes(p.type.toLowerCase()));
    }
    return products.filter(p => p.type?.toLowerCase() === lowerCaseValue);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Collection</h1>
        <p className="mt-2 text-lg text-muted-foreground">Browse through our curated selection of premium accessories.</p>
      </div>
      
      <Tabs defaultValue="all" className="mt-10">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 mx-auto max-w-2xl">
              {productTabs.map(tab => (
                 <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>
              ))}
          </TabsList>
          
          {productTabs.map(tab => (
            <TabsContent key={tab.value} value={tab.value}>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    <ProductGrid products={getProductsForTab(tab.value)} />
                </div>
            </TabsContent>
          ))}
      </Tabs>
    </div>
  );
}
