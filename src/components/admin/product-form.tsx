'use client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useProducts } from '@/context/product-context';
import type { Product } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Loader2, PlusCircle, Trash2 } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Brand is required.'),
  type: z.string().optional(),
  imageUrl: z.string().url('Please enter a valid image URL.'),
  imageHint: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
  images: z.array(z.object({ url: z.string().url('Please enter a valid image URL.') })).optional(),
  videoUrl: z.string().url().optional().or(z.literal('')),
  specifications: z.array(z.object({ name: z.string().min(1), value: z.string().min(1) })).optional(),
  offer: z.string().optional(),
  // New Coupon Fields
  couponCode: z.string().optional(),
  couponDiscount: z.string().optional(),
  showCoupon: z.boolean().default(false),
  // Calculation fields
  couponDiscountType: z.enum(['percentage', 'fixed']).optional().default('percentage'),
  couponDiscountValue: z.coerce.number().optional().default(0),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product;
  prefilledType?: string;
}

const BRANDS = [
  'Apple',
  'Samsung',
  'Google',
  'OnePlus',
  'JusttCase Audio',
  'Charging',
  'Accessories',
  'Other'
];

const ProductForm = ({ open, onOpenChange, product, prefilledType }: ProductFormProps) => {
  const { addProduct, updateProduct } = useProducts();
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      category: '',
      type: '',
      imageUrl: '',
      imageHint: '',
      ratingText: 'Rated 5 Stars',
      images: [],
      videoUrl: '',
      specifications: [],
      offer: '',
      couponCode: '',
      couponDiscount: '',
      showCoupon: false,
      couponDiscountType: 'percentage',
      couponDiscountValue: 0,
    },
  });

  const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
    control: form.control,
    name: 'images'
  });

  const { fields: specFields, append: appendSpec, remove: removeSpec } = useFieldArray({
    control: form.control,
    name: 'specifications'
  });
  
  useEffect(() => {
    if (open) {
      if (product) {
          form.reset({
              name: product.name,
              description: product.description,
              price: product.price,
              category: product.category,
              type: product.type || '',
              imageUrl: product.imageUrl,
              imageHint: product.imageHint || '',
              ratingText: product.ratingText,
              images: product.images?.map(url => ({ url })) || [],
              videoUrl: product.videoUrl || '',
              specifications: product.specifications || [],
              offer: product.offer || '',
              couponCode: product.couponCode || '',
              couponDiscount: product.couponDiscount || '',
              showCoupon: product.showCoupon || false,
              couponDiscountType: product.couponDiscountType || 'percentage',
              couponDiscountValue: product.couponDiscountValue || 0,
          });
      } else {
          form.reset({
              name: '',
              description: '',
              price: 0,
              category: '',
              type: prefilledType || '',
              imageUrl: '',
              imageHint: '',
              ratingText: 'Rated 5 Stars',
              images: [],
              videoUrl: '',
              specifications: [],
              offer: '',
              couponCode: '',
              couponDiscount: '',
              showCoupon: false,
              couponDiscountType: 'percentage',
              couponDiscountValue: 0,
          });
      }
    }
  }, [product, open, form, prefilledType]);

  const onSubmit = async (data: ProductFormValues) => {
    setIsSaving(true);
    try {
        const productData = {
          ...data,
          images: data.images?.map(img => img.url) || [],
        };

        if (product) {
          updateProduct({ ...product, ...productData, id: product.id });
          toast({ title: 'Product Updated', description: 'Changes have been saved successfully.' });
        } else {
          addProduct(productData as Omit<Product, 'id'>);
          toast({ title: 'Product Created', description: 'New product has been added to the catalog.' });
        }
        onOpenChange(false);
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Error Saving Product', description: error.message });
    } finally {
        setIsSaving(false);
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          <DialogDescription>
            Enter the details for the product. All fields marked with * are required.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col max-h-[70vh]">
            <ScrollArea className="flex-grow p-1 pr-3">
              <div className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="description" render={({ field }) => (
                  <FormItem><FormLabel>Description *</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="grid grid-cols-3 gap-4">
                  <FormField control={form.control} name="price" render={({ field }) => (
                      <FormItem><FormLabel>Price (₹) *</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="category" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Brand *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Brand" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {BRANDS.map(brand => (
                              <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                  )}/>
                  <FormField control={form.control} name="type" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <FormControl><Input placeholder="e.g. Cases, TWS" {...field} readOnly={!!prefilledType} /></FormControl>
                        <FormMessage />
                      </FormItem>
                  )}/>
                </div>
                
                <div className="space-y-4 border p-4 rounded-md bg-muted/20">
                    <h3 className="font-bold text-sm flex items-center gap-2">Coupon & Offers</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="couponCode" render={({ field }) => (
                            <FormItem><FormLabel>Coupon Code</FormLabel><FormControl><Input placeholder="e.g. SAVE10" {...field} className="uppercase font-bold" /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="couponDiscount" render={({ field }) => (
                            <FormItem><FormLabel>Discount Label</FormLabel><FormControl><Input placeholder="e.g. 10% OFF" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 items-end">
                         <FormField control={form.control} name="couponDiscountType" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Math Type</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                                        <SelectItem value="fixed">Fixed (₹)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name="couponDiscountValue" render={({ field }) => (
                            <FormItem><FormLabel>Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem>
                        )}/>
                        <FormField control={form.control} name="showCoupon" render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-2 shadow-sm bg-background">
                                <div className="space-y-0.5">
                                    <FormLabel className="text-xs">Show Code?</FormLabel>
                                </div>
                                <FormControl>
                                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                            </FormItem>
                        )}/>
                    </div>
                    <FormField control={form.control} name="offer" render={({ field }) => (
                      <FormItem><FormLabel>Banner Offer (e.g. Limited Time Offer)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )}/>
                </div>

                <FormField control={form.control} name="imageUrl" render={({ field }) => (
                  <FormItem><FormLabel>Main Image URL *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="ratingText" render={({ field }) => (
                  <FormItem><FormLabel>Rating Label (e.g. Rated 5 Stars)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="imageHint" render={({ field }) => (
                    <FormItem><FormLabel>AI Image Hint</FormLabel><FormControl><Input placeholder="e.g. phone case" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
              </div>
              
              <div className="space-y-4">
                <FormLabel>Additional Image URLs</FormLabel>
                {imageFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <FormField
                        control={form.control}
                        name={`images.${index}.url`}
                        render={({ field }) => (
                            <FormItem className="flex-grow">
                                <FormControl>
                                    <Input placeholder="https://example.com/image.jpg" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="button" variant="destructive" size="icon" onClick={() => removeImage(index)} className="shrink-0"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendImage({ url: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Image URL</Button>
              </div>

              <FormField control={form.control} name="videoUrl" render={({ field }) => (
                  <FormItem><FormLabel>YouTube Embed URL</FormLabel><FormControl><Input placeholder="https://www.youtube.com/embed/..." {...field} /></FormControl><FormMessage /></FormItem>
              )}/>

              <div className="space-y-4">
                <FormLabel>Specifications</FormLabel>
                {specFields.map((field, index) => (
                  <div key={field.id} className="flex gap-2">
                    <FormField control={form.control} name={`specifications.${index}.name`} render={({ field }) => (
                        <FormItem className="flex-grow"><FormControl><Input {...field} placeholder="Property (e.g. Material)" /></FormControl></FormItem>
                    )}/>
                    <FormField control={form.control} name={`specifications.${index}.value`} render={({ field }) => (
                        <FormItem className="flex-grow"><FormControl><Input {...field} placeholder="Value (e.g. Leather)" /></FormControl></FormItem>
                    )}/>
                    <Button type="button" variant="destructive" size="icon" onClick={() => removeSpec(index)} className="shrink-0"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendSpec({ name: '', value: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Specification</Button>
              </div>
              </div>
            </ScrollArea>
            <DialogFooter className="pt-4 border-t flex-shrink-0">
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isSaving}>
                    {isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : (product ? 'Save Changes' : 'Create Product')}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;
