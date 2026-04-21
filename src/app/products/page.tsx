'use client';

import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductsPage() {
  const { products } = useProducts();

  const brands = [...new Set(products.map(p => p.category))].sort();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">All Products</h1>
        <p className="mt-2 text-lg text-muted-foreground">Select a brand to see our collection of premium cases.</p>
      </div>
      
      {brands.length > 0 ? (
        <Tabs defaultValue={brands[0]} className="mt-10">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mx-auto max-w-2xl">
            {brands.map(brand => (
              <TabsTrigger key={brand} value={brand}>{brand}</TabsTrigger>
            ))}
          </TabsList>
          
          {brands.map(brand => (
            <TabsContent key={brand} value={brand}>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {products.filter(p => p.category === brand).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      ) : (
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground">No products available at the moment.</p>
        </div>
      )}
    </div>
  );
}
