'use client';

import { useProducts } from '@/context/product-context';
import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { notFound, useParams } from 'next/navigation';
import { ShoppingCart, Tag, Sparkles, Film, Check, Copy, CheckCircle2, Palette } from 'lucide-react';
import ProductCard from '@/components/store/product-card';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Coupon, Product, ColorVariant } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const CouponCard = ({ code, discount, description, isLimited = false }: { code: string, discount: string, description?: string, isLimited?: boolean }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Card className="border-dashed border-2 border-accent/50 bg-accent/5 relative overflow-hidden group">
            {isLimited && (
                <Badge variant="destructive" className="absolute top-0 right-0 rounded-none rounded-bl-lg text-[10px] uppercase font-bold py-0 px-2">
                    Limited Time
                </Badge>
            )}
            <CardContent className="p-4 flex items-center justify-between gap-4">
                <div className="space-y-1 flex-grow">
                    <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-lg text-primary">{code}</span>
                        <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">{discount}</Badge>
                    </div>
                    {description && <p className="text-xs text-muted-foreground">{description}</p>}
                </div>
                <Button 
                    size="sm" 
                    variant={copied ? "default" : "outline"} 
                    className={cn("shrink-0 transition-all", copied && "bg-green-600 hover:bg-green-700")}
                    onClick={handleCopy}
                >
                    {copied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span className="ml-2 hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
                </Button>
            </CardContent>
        </Card>
    );
};

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { getProductById, products } = useProducts();
  const { addToCart } = useCart();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const product = getProductById(params.id);

  // Variant State
  const activeVariants = useMemo(() => product?.colors?.filter(c => c.active) || [], [product]);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  
  // Media State
  const [mainMedia, setMainMedia] = useState({ type: 'image', url: '' });

  // Reset main media when selected color changes
  useEffect(() => {
    if (activeVariants.length > 0 && activeVariants[selectedColorIndex]) {
        const colorImages = activeVariants[selectedColorIndex].images;
        if (colorImages && colorImages.length > 0) {
            setMainMedia({ type: 'image', url: colorImages[0] });
        }
    } else if (product) {
        setMainMedia({ type: 'image', url: product.imageUrl });
    }
  }, [selectedColorIndex, activeVariants, product]);

  // Fetch Universal Coupons
  const universalCouponsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'coupons'), where('active', '==', true));
  }, [firestore]);

  const { data: universalCoupons } = useCollection<Coupon>(universalCouponsQuery);

  if (!product) {
    notFound();
  }
  
  const mediaThumbnails = useMemo(() => {
    // If a color variant is selected, only show its images
    if (activeVariants.length > 0 && activeVariants[selectedColorIndex]) {
        return activeVariants[selectedColorIndex].images.map(url => ({ type: 'image' as const, url }));
    }
    
    // Otherwise fallback to global gallery
    return [
      { type: 'image' as const, url: product.imageUrl },
      ...(product.images || []).map(url => ({ type: 'image' as const, url })),
      ...(product.videoUrl ? [{ type: 'video' as const, url: product.videoUrl }] : []),
    ];
  }, [product, activeVariants, selectedColorIndex]);

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <Card>
            <CardContent className="p-4">
              <div className="aspect-square relative mb-4 rounded-lg overflow-hidden border bg-muted/20">
                {mainMedia.type === 'image' ? (
                  mainMedia.url ? (
                    <Image
                      src={mainMedia.url}
                      alt={product.name}
                      data-ai-hint={product.imageHint}
                      fill
                      className="object-cover transition-all duration-300 animate-in fade-in"
                    />
                  ) : <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Preview</div>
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
              <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {mediaThumbnails.map((media, index) => (
                  <button 
                    key={index}
                    onClick={() => setMainMedia(media)} 
                    className={cn(
                        "relative h-16 w-16 rounded-md overflow-hidden border-2 transition shrink-0", 
                        mainMedia.url === media.url ? 'border-primary shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                    )}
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

        <div className="space-y-6">
          <div>
            {product.offer && <Badge variant="destructive" className="mb-2 text-base font-semibold"><Sparkles className="mr-2 h-4 w-4"/> {product.offer}</Badge>}
            <h1 className="font-headline text-4xl lg:text-5xl font-bold">{product.name}</h1>
            <div className="flex items-center gap-4 mt-2">
                <p className="text-3xl font-bold text-accent">₹{product.price.toFixed(2)}</p>
                <Badge variant="outline" className="text-muted-foreground border-muted-foreground/30">Free Shipping</Badge>
            </div>
          </div>

          {/* Color Variant Selector */}
          {activeVariants.length > 0 && (
            <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-muted-foreground" />
                    <h3 className="font-bold text-lg">Color: <span className="text-primary">{activeVariants[selectedColorIndex].colorName}</span></h3>
                </div>
                <div className="flex flex-wrap gap-3">
                    {activeVariants.map((color, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelectedColorIndex(idx)}
                            className={cn(
                                "group relative flex flex-col items-center gap-1.5 p-1 rounded-full transition-all",
                                selectedColorIndex === idx ? "ring-2 ring-primary ring-offset-2" : "hover:scale-110"
                            )}
                            title={color.colorName}
                        >
                            <div 
                                className="h-10 w-10 rounded-full border border-black/10 shadow-inner"
                                style={{ backgroundColor: color.colorCode }}
                            />
                            {selectedColorIndex === idx && (
                                <div className="absolute -bottom-6 whitespace-nowrap bg-primary text-primary-foreground text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {color.colorName}
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
          )}
          
          <div className="space-y-4 pt-4">
             <div className="flex items-center gap-2">
                <Tag className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-lg">Offers & Coupons</h3>
             </div>
             <div className="grid gap-3">
                {/* Product Specific Coupon */}
                {product.showCoupon && product.couponCode && (
                    <CouponCard 
                        code={product.couponCode} 
                        discount={product.couponDiscount || "SPECIAL"} 
                        description="Valid only for this product"
                        isLimited={true}
                    />
                )}
                
                {/* Universal Coupons */}
                {universalCoupons?.map(coupon => (
                    <CouponCard 
                        key={coupon.id}
                        code={coupon.couponCode}
                        discount={coupon.couponDiscount}
                        description={coupon.description}
                    />
                ))}

                {!product.showCoupon && (!universalCoupons || universalCoupons.length === 0) && (
                    <p className="text-sm text-muted-foreground italic">No active coupons available at the moment.</p>
                )}
             </div>
          </div>
          
          <p className="text-base text-muted-foreground">{product.description.split('. ')[0]}.</p>
          
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t">
             {product.specifications?.slice(0, 4).map(spec => (
                <li key={spec.name} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground"><strong className="text-foreground">{spec.name}:</strong> {spec.value}</span>
                </li>
            ))}
          </ul>

          <div className="pt-6">
            <Button size="lg" className="w-full md:w-auto font-bold text-lg h-14 px-12" onClick={() => addToCart(product)}>
              <ShoppingCart className="mr-2 h-6 w-6" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>

       <div className="mt-20">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
            <TabsTrigger value="description" className="text-lg">Description</TabsTrigger>
            <TabsTrigger value="specifications" className="text-lg">Specifications</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-8">
            <Card>
              <CardContent className="p-8 text-muted-foreground leading-relaxed whitespace-pre-line text-lg">
                {product.description}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="specifications" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <Table>
                  <TableBody>
                    {product.specifications?.map(spec => (
                      <TableRow key={spec.name}>
                        <TableCell className="font-bold w-1/3 text-lg">{spec.name}</TableCell>
                        <TableCell className="text-lg">{spec.value}</TableCell>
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
        <div className="mt-24">
            <div className="flex flex-col items-center mb-12">
                <h2 className="font-headline text-4xl font-bold">Related Products</h2>
                <div className="h-1 w-20 bg-accent mt-4 rounded-full"></div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {relatedProducts.map(p => (
                    <ProductCard key={p.id} product={p}/>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
