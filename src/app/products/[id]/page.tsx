'use client';

import { useProducts } from '@/context/product-context';
import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { notFound, useParams } from 'next/navigation';
import { ShoppingCart, Tag, Sparkles, Film, Check } from 'lucide-react';
import ProductCard from '@/components/store/product-card';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { getProductById, products } = useProducts();
  const { addToCart } = useCart();
  
  const product = getProductById(params.id);

  const [mainMedia, setMainMedia] = useState({ type: 'image', url: product?.imageUrl || '' });

  if (!product) {
    notFound();
  }
  
  const allImages = [product.imageUrl, ...(product.images || [])];
  
  const mediaThumbnails = [
    { type: 'image', url: product.imageUrl },
    ...(product.images || []).map(url => ({ type: 'image' as const, url })),
    ...(product.videoUrl ? [{ type: 'video' as const, url: product.videoUrl }] : []),
  ]

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <Card>
            <CardContent className="p-4">
              <div className="aspect-square relative mb-4 rounded-lg overflow-hidden">
                {mainMedia.type === 'image' ? (
                  <Image
                    src={mainMedia.url}
                    alt={product.name}
                    data-ai-hint={product.imageHint}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <iframe 
                    src={mainMedia.url} 
                    title={product.name} 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen 
                    className="w-full h-full"
                  ></iframe>
                )}
              </div>
              <div className="flex gap-2">
                {mediaThumbnails.map((media, index) => (
                  <button 
                    key={index}
                    onClick={() => setMainMedia(media)} 
                    className={cn("relative h-16 w-16 rounded-md overflow-hidden border-2 transition", mainMedia.url === media.url ? 'border-primary' : 'border-transparent')}
                  >
                    {media.type === 'image' ? (
                      <Image src={media.url} alt={`Thumbnail ${index + 1}`} fill className="object-cover" />
                    ) : (
                      <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                        <Film className="h-8 w-8 text-slate-500" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          {product.offer && <Badge variant="destructive" className="mb-2 text-base font-semibold"><Sparkles className="mr-2 h-4 w-4"/> {product.offer}</Badge>}
          <h1 className="font-headline text-4xl lg:text-5xl font-bold">{product.name}</h1>
          <p className="mt-2 text-3xl font-bold text-accent">₹{product.price.toFixed(2)}</p>
          {product.coupon && (
              <div className="mt-4 flex items-center gap-2">
                  <Tag className="h-5 w-5 text-green-600" />
                  <p className="text-sm text-muted-foreground">
                      Use coupon <strong className="text-foreground bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded">{product.coupon}</strong> for an extra discount!
                  </p>
              </div>
          )}
          
          <p className="mt-4 text-base text-muted-foreground">{product.description.split('. ')[0]}.</p>
          
          <ul className="mt-6 space-y-3">
             {product.specifications?.slice(0,3).map(spec => (
                <li key={spec.name} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500" />
                    <span className="font-medium text-muted-foreground"><strong className="text-foreground">{spec.name}:</strong> {spec.value}</span>
                </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button size="lg" className="w-full md:w-auto font-bold text-lg" onClick={() => addToCart(product)}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>

       <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="description">Full Description</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
          </TabsList>
          <TabsContent value="description">
            <Card>
              <CardContent className="p-6 text-muted-foreground leading-relaxed whitespace-pre-line">
                {product.description}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="specifications">
            <Card>
              <CardContent className="p-6">
                <Table>
                  <TableBody>
                    {product.specifications?.map(spec => (
                      <TableRow key={spec.name}>
                        <TableCell className="font-semibold w-1/3">{spec.name}</TableCell>
                        <TableCell>{spec.value}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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
