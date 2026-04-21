'use client';

import { useProducts } from '@/context/product-context';
import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import { ShoppingCart, ShieldCheck, Zap, Package } from 'lucide-react';
import ProductCard from '@/components/store/product-card';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { getProductById, products } = useProducts();
  const { addToCart } = useCart();
  
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
          <Image
            src={product.imageUrl}
            alt={product.name}
            data-ai-hint={product.imageHint}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="font-headline text-4xl lg:text-5xl font-bold">{product.name}</h1>
          <p className="mt-2 text-3xl font-bold text-accent">${product.price.toFixed(2)}</p>
          <p className="mt-4 text-lg text-muted-foreground">{product.description}</p>
          
          <div className="mt-6 space-y-4">
             <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-accent" />
                <span className="font-medium">Durable & Protective</span>
            </div>
             <div className="flex items-center gap-3">
                <Zap className="h-6 w-6 text-accent" />
                <span className="font-medium">Sleek, Modern Design</span>
            </div>
             <div className="flex items-center gap-3">
                <Package className="h-6 w-6 text-accent" />
                <span className="font-medium">Premium Materials</span>
            </div>
          </div>

          <div className="mt-8">
            <Button size="lg" className="w-full md:w-auto font-bold text-lg" onClick={() => addToCart(product)}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
      
      {relatedProducts.length > 0 && (
        <div className="mt-20">
            <h2 className="font-headline text-3xl font-bold text-center">Related Products</h2>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => (
                    <ProductCard key={p.id} product={p}/>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
