'use client';

import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';

export default function ProductsPage() {
  const { products } = useProducts();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">All Products</h1>
        <p className="mt-2 text-lg text-muted-foreground">Discover our full range of cases, pouches, and accessories.</p>
      </div>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
