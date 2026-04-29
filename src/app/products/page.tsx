'use client';

import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from '@/lib/types';
import { PackageOpen } from 'lucide-react';

const protectionTypes = ['cases', 'tempered glasses', 'camera lens', 'straps', 'pop sockets'];
const soundTypes = ['tws', 'neckbands', 'mini speakers', 'speakers', 'sound bars'];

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

export default function ProductsPage() {
  const { products } = useProducts();

  const allProducts = products;
  const protectionProducts = products.filter(p => p.type && protectionTypes.includes(p.type.toLowerCase()));
  const soundProducts = products.filter(p => p.type && soundTypes.includes(p.type.toLowerCase()));
  const gadgetProducts = products.filter(p => p.type && !protectionTypes.includes(p.type.toLowerCase()) && !soundTypes.includes(p.type.toLowerCase()));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Collection</h1>
        <p className="mt-2 text-lg text-muted-foreground">Browse through our curated selection of premium accessories.</p>
      </div>
      
      <Tabs defaultValue="all" className="mt-10">
          <TabsList className="grid w-full grid-cols-4 mx-auto max-w-lg">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="protection">Protection</TabsTrigger>
              <TabsTrigger value="sound">Sound</TabsTrigger>
              <TabsTrigger value="gadgets">Gadgets</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  <ProductGrid products={allProducts} />
              </div>
          </TabsContent>
          <TabsContent value="protection">
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  <ProductGrid products={protectionProducts} />
              </div>
          </TabsContent>
          <TabsContent value="sound">
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  <ProductGrid products={soundProducts} />
              </div>
          </TabsContent>
          <TabsContent value="gadgets">
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                  <ProductGrid products={gadgetProducts} />
              </div>
          </TabsContent>
      </Tabs>
    </div>
  );
}
