'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/products/${product.id}`} className="flex-grow flex flex-col">
        <CardHeader className="p-0 relative">
          <div className="aspect-square relative">
            <Image
              src={product.imageUrl}
              alt={product.name}
              data-ai-hint={product.imageHint}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <Badge variant="secondary" className="absolute top-2 right-2">{product.category}</Badge>
        </CardHeader>
        <CardContent className="p-4 flex-grow flex flex-col">
          <CardTitle className="text-lg leading-snug tracking-tight">
            {product.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">{product.ratingText}</p>
          <p className="mt-2 text-xl font-semibold text-primary mt-auto">
            ₹{product.price.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
          </p>
        </CardContent>
      </Link>
    </Card>
  );
};

export default ProductCard;
