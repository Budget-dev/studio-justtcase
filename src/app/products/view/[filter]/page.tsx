'use client';

import { useParams } from 'next/navigation';
import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';
import type { Product } from '@/lib/types';
import { PackageOpen } from 'lucide-react';

const protectionTypes = ['cases', 'tempered glasses', 'camera lens', 'straps', 'pop sockets'];
const soundTypes = ['tws', 'neckbands', 'mini speakers', 'speakers', 'sound bars'];

export default function FilteredProductsPage() {
  const params = useParams<{ filter: string }>();
  const { products } = useProducts();

  const filter = params.filter ? decodeURIComponent(params.filter) : 'all';

  const getFilteredProducts = (): Product[] => {
    const lowerCaseFilter = filter.toLowerCase();
    if (lowerCaseFilter === 'protection') {
      return products.filter(p => p.type && protectionTypes.includes(p.type.toLowerCase()));
    }
    if (lowerCaseFilter === 'sound') {
      return products.filter(p => p.type && soundTypes.includes(p.type.toLowerCase()));
    }
    if (lowerCaseFilter === 'gadgets') {
         return products.filter(p => p.type && !protectionTypes.includes(p.type.toLowerCase()) && !soundTypes.includes(p.type.toLowerCase()));
    }
    // Filter by specific type, e.g., 'cases'
    return products.filter(p => p.type?.toLowerCase().replace(/\s/g, '-') === lowerCaseFilter);
  };

  const filteredProducts = getFilteredProducts();
  const title = filter.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Explore our collection of {title.toLowerCase()}.
        </p>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center mt-16 flex flex-col items-center">
          <PackageOpen className="mx-auto h-24 w-24 text-muted-foreground/50" />
          <h2 className="mt-6 text-2xl font-semibold">No Products Found</h2>
          <p className="mt-2 text-muted-foreground">
            There are currently no products available in the "{title}" category.
          </p>
        </div>
      )}
    </div>
  );
}
