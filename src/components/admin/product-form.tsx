'use client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { useProducts } from '@/context/product-context';
import type { Product } from '@/lib/types';
import { useEffect } from 'react';
import { PlusCircle, Trash2 } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Category (Brand) is required.'),
  type: z.string().optional(),
  imageUrl: z.string().url('Must be a valid URL.'),
  imageHint: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
  images: z.array(z.object({ url: z.string().url() })).optional(),
  videoUrl: z.string().url().optional().or(z.literal('')),
  specifications: z.array(z.object({ name: z.string().min(1), value: z.string().min(1) })).optional(),
  offer: z.string().optional(),
  coupon: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product;
  prefilledType?: string;
}

const ProductForm = ({ open, onOpenChange, product, prefilledType }: ProductFormProps) => {
  const { addProduct, updateProduct } = useProducts();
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
      coupon: '',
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
              coupon: product.coupon || '',
          });
      } else {
          form.reset({
              name: '',
              description: '',
              price: 0,
              category: '',
              type: prefilledType || '',
              imageUrl: `https://picsum.photos/seed/${Date.now()}/600/600`,
              imageHint: '',
              ratingText: 'Rated 5 Stars',
              images: [],
              videoUrl: '',
              specifications: [],
              offer: '',
              coupon: '',
          });
      }
    }
  }, [product, open, form, prefilledType]);

  const onSubmit = (data: ProductFormValues) => {
    const productData = {
      ...data,
      images: data.images?.map(img => img.url),
    };
    if (product) {
      updateProduct({ ...product, ...productData, id: product.id });
    } else {
      addProduct(productData as Omit<Product, 'id'>);
    }
    onOpenChange(false);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          <DialogDescription>
            {product ? 'Update the details of the existing product.' : 'Fill in the details for the new product.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="max-h-[70vh] p-1">
            <div className="space-y-4 py-4 pr-4">
             <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
             )}/>
             <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} rows={5} /></FormControl><FormMessage /></FormItem>
             )}/>
             <div className="grid grid-cols-3 gap-4">
                <FormField control={form.control} name="price" render={({ field }) => (
                    <FormItem><FormLabel>Price</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem><FormLabel>Brand</FormLabel><FormControl><Input placeholder="e.g. Apple, Samsung" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="type" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Type</FormLabel>
                      <FormControl><Input placeholder="e.g. Cases, TWS" {...field} readOnly={!!prefilledType} /></FormControl>
                      <FormMessage />
                    </FormItem>
                )}/>
             </div>
             <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="ratingText" render={({ field }) => (
                <FormItem><FormLabel>Rating Text</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
              <FormField control={form.control} name="imageHint" render={({ field }) => (
                  <FormItem><FormLabel>Image Hint</FormLabel><FormControl><Input placeholder="e.g. phone case" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
            </div>
             <FormField control={form.control} name="imageUrl" render={({ field }) => (
                <FormItem><FormLabel>Main Image URL</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
             )}/>
             
            <div>
              <FormLabel>Additional Images</FormLabel>
              <div className="space-y-2 mt-2">
                {imageFields.map((field, index) => (
                  <div key={field.id} className="flex items-center gap-2">
                    <FormField
                      control={form.control}
                      name={`images.${index}.url`}
                      render={({ field }) => (
                          <FormItem className="flex-grow"><FormControl><Input {...field} placeholder="https://example.com/image.jpg" /></FormControl><FormMessage /></FormItem>
                      )}
                    />
                    <Button type="button" variant="destructive" size="icon" onClick={() => removeImage(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendImage({ url: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Image URL</Button>
              </div>
            </div>

             <FormField control={form.control} name="videoUrl" render={({ field }) => (
                <FormItem><FormLabel>Video URL (YouTube Embed)</FormLabel><FormControl><Input placeholder="https://www.youtube.com/embed/..." {...field} /></FormControl><FormMessage /></FormItem>
             )}/>

            <div>
              <FormLabel>Specifications</FormLabel>
              <div className="space-y-2 mt-2">
                {specFields.map((field, index) => (
                  <div key={field.id} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
                     <FormField
                      control={form.control}
                      name={`specifications.${index}.name`}
                      render={({ field }) => (
                          <FormItem><FormControl><Input {...field} placeholder="Name (e.g. Material)" /></FormControl><FormMessage /></FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`specifications.${index}.value`}
                      render={({ field }) => (
                          <FormItem><FormControl><Input {...field} placeholder="Value (e.g. Polycarbonate)" /></FormControl><FormMessage /></FormItem>
                      )}
                    />
                    <Button type="button" variant="destructive" size="icon" onClick={() => removeSpec(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendSpec({ name: '', value: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Specification</Button>
              </div>
            </div>

             <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="offer" render={({ field }) => (
                    <FormItem><FormLabel>Offer Text</FormLabel><FormControl><Input placeholder="e.g. 20% Off" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="coupon" render={({ field }) => (
                    <FormItem><FormLabel>Coupon Code</FormLabel><FormControl><Input placeholder="e.g. SAVE20" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
             </div>

            </div>
            </ScrollArea>
            <DialogFooter className="mt-4 pt-4 border-t">
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit">{product ? 'Save Changes' : 'Create Product'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;
