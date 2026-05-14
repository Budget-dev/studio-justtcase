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
import { Loader2, PlusCircle, Trash2, Upload, X } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useStorage } from '@/firebase';
import { v4 as uuidv4 } from 'uuid';
import Image from 'next/image';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Brand is required.'),
  type: z.string().optional(),
  imageUrl: z.string().url('Please enter a valid image URL.'),
  imageHint: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
  images: z.array(z.string().url()).optional(),
  videoUrl: z.string().url().optional().or(z.literal('')),
  specifications: z.array(z.object({ name: z.string().min(1), value: z.string().min(1) })).optional(),
  offer: z.string().optional(),
  couponCode: z.string().optional(),
  couponDiscount: z.string().optional(),
  showCoupon: z.boolean().default(false),
  couponDiscountType: z.enum(['percentage', 'fixed']).optional().default('percentage'),
  couponDiscountValue: z.coerce.number().optional().default(0),
  colors: z.array(z.object({
    colorName: z.string().min(1, 'Color name required'),
    colorCode: z.string().min(1, 'Color code required'),
    images: z.array(z.string().url()),
    active: z.boolean().default(true),
  })).optional(),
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
  const storage = useStorage();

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
      colors: [],
    },
  });

  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: form.control,
    name: 'colors'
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
              images: product.images || [],
              videoUrl: product.videoUrl || '',
              specifications: product.specifications || [],
              offer: product.offer || '',
              couponCode: product.couponCode || '',
              couponDiscount: product.couponDiscount || '',
              showCoupon: product.showCoupon || false,
              couponDiscountType: product.couponDiscountType || 'percentage',
              couponDiscountValue: product.couponDiscountValue || 0,
              colors: product.colors || [],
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
              colors: [],
          });
      }
    }
  }, [product, open, form, prefilledType]);

  const handleImageUpload = async (file: File) => {
    if (!storage) throw new Error('Storage not available');
    const storageRef = ref(storage, `products/${uuidv4()}-${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const onMainImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const url = await handleImageUpload(file);
        form.setValue('imageUrl', url);
        toast({ title: 'Image Uploaded' });
      } catch (err) {
        toast({ variant: 'destructive', title: 'Upload Failed' });
      }
    }
  };

  const onAddGalleryImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      try {
        const currentImages = form.getValues('images') || [];
        const newUrls = await Promise.all(Array.from(files).map(file => handleImageUpload(file)));
        form.setValue('images', [...currentImages, ...newUrls]);
        toast({ title: `${newUrls.length} images added to gallery` });
      } catch (err) {
        toast({ variant: 'destructive', title: 'Gallery Upload Failed' });
      }
    }
  };

  const onAddColorVariantImages = async (colorIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      try {
        const currentColorImages = form.getValues(`colors.${colorIndex}.images`) || [];
        const newUrls = await Promise.all(Array.from(files).map(file => handleImageUpload(file)));
        form.setValue(`colors.${colorIndex}.images`, [...currentColorImages, ...newUrls]);
        toast({ title: `Images added to ${form.getValues(`colors.${colorIndex}.colorName`)}` });
      } catch (err) {
        toast({ variant: 'destructive', title: 'Variant Upload Failed' });
      }
    }
  };

  const onSubmit = async (data: ProductFormValues) => {
    setIsSaving(true);
    try {
        if (product) {
          updateProduct({ ...product, ...data, id: product.id });
          toast({ title: 'Product Updated' });
        } else {
          addProduct(data as Omit<Product, 'id'>);
          toast({ title: 'Product Created' });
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
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          <DialogDescription>Manage colors, images, and variations.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col max-h-[80vh]">
            <ScrollArea className="flex-grow p-1 pr-3">
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Name *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="category" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Brand *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select Brand" /></SelectTrigger></FormControl>
                          <SelectContent>{BRANDS.map(brand => (<SelectItem key={brand} value={brand}>{brand}</SelectItem>))}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                  )}/>
                </div>

                <FormField control={form.control} name="description" render={({ field }) => (
                  <FormItem><FormLabel>Description *</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem>
                )}/>

                <div className="grid grid-cols-3 gap-4">
                  <FormField control={form.control} name="price" render={({ field }) => (
                      <FormItem><FormLabel>Price (₹) *</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="type" render={({ field }) => (
                      <FormItem><FormLabel>Type</FormLabel><FormControl><Input placeholder="e.g. Cases" {...field} readOnly={!!prefilledType} /></FormControl></FormItem>
                  )}/>
                   <FormField control={form.control} name="ratingText" render={({ field }) => (
                      <FormItem><FormLabel>Rating Label</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                   )}/>
                </div>

                {/* Media Section */}
                <div className="space-y-4 border p-4 rounded-md bg-muted/20">
                  <h3 className="font-bold text-sm">Main Display Media</h3>
                  <div className="flex flex-wrap gap-4 items-start">
                    <div className="space-y-2">
                       <FormLabel>Main Product Image *</FormLabel>
                       <div className="flex items-center gap-4">
                          {form.watch('imageUrl') && (
                            <div className="relative h-20 w-20 rounded border overflow-hidden">
                              <Image src={form.watch('imageUrl')} alt="Preview" fill className="object-cover" />
                            </div>
                          )}
                          <Button type="button" variant="outline" className="relative cursor-pointer">
                            <Upload className="mr-2 h-4 w-4" /> Upload
                            <Input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={onMainImageChange} />
                          </Button>
                       </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <FormLabel>Gallery Images</FormLabel>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {form.watch('images')?.map((url, idx) => (
                        <div key={idx} className="relative h-16 w-16 group">
                          <Image src={url} alt="Gallery" fill className="object-cover rounded border" />
                          <button 
                            type="button" 
                            className="absolute -top-1 -right-1 bg-destructive text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => {
                              const imgs = form.getValues('images') || [];
                              form.setValue('images', imgs.filter((_, i) => i !== idx));
                            }}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                    <Button type="button" variant="secondary" size="sm" className="relative">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Gallery Images
                      <Input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={onAddGalleryImage} />
                    </Button>
                  </div>
                </div>

                {/* Color Variants */}
                <div className="space-y-4 border p-4 rounded-md bg-accent/5 border-accent/20">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-sm text-accent-foreground">Color Variants (Flipkart Style)</h3>
                        <Button type="button" variant="outline" size="sm" onClick={() => appendColor({ colorName: '', colorCode: '#000000', images: [], active: true })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Color
                        </Button>
                    </div>
                    
                    <div className="space-y-6">
                        {colorFields.map((field, index) => (
                            <div key={field.id} className="p-4 border rounded-lg bg-background space-y-4 shadow-sm relative">
                                <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive" onClick={() => removeColor(index)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                                    <FormField control={form.control} name={`colors.${index}.colorName`} render={({ field }) => (
                                        <FormItem><FormLabel>Color Name</FormLabel><FormControl><Input placeholder="e.g. Midnight Black" {...field} /></FormControl></FormItem>
                                    )}/>
                                    <FormField control={form.control} name={`colors.${index}.colorCode`} render={({ field }) => (
                                        <FormItem className="space-y-1">
                                            <FormLabel>Color Swatch</FormLabel>
                                            <div className="flex items-center gap-2">
                                                <FormControl><Input type="color" {...field} className="w-12 h-10 p-1" /></FormControl>
                                                <code className="text-xs font-mono">{field.value}</code>
                                            </div>
                                        </FormItem>
                                    )}/>
                                    <FormField control={form.control} name={`colors.${index}.active`} render={({ field }) => (
                                        <FormItem className="flex items-center gap-2 pb-2">
                                            <FormLabel className="mt-0">Available?</FormLabel>
                                            <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                        </FormItem>
                                    )}/>
                                </div>

                                <div className="space-y-2">
                                    <FormLabel>Color Specific Images</FormLabel>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {form.watch(`colors.${index}.images`)?.map((url, imgIdx) => (
                                            <div key={imgIdx} className="relative h-14 w-14 group">
                                                <Image src={url} alt="Variant" fill className="object-cover rounded border" />
                                                <button 
                                                    type="button" 
                                                    className="absolute -top-1 -right-1 bg-destructive text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100"
                                                    onClick={() => {
                                                        const current = form.getValues(`colors.${index}.images`);
                                                        form.setValue(`colors.${index}.images`, current.filter((_, i) => i !== imgIdx));
                                                    }}
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <Button type="button" variant="outline" size="xs" className="relative h-8 text-xs">
                                        <Upload className="mr-2 h-3 w-3" /> Upload Images for {form.watch(`colors.${index}.colorName`) || 'this color'}
                                        <Input type="file" multiple accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => onAddColorVariantImages(index, e)} />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        {colorFields.length === 0 && (
                            <p className="text-center py-4 text-sm text-muted-foreground italic border-2 border-dashed rounded-lg">
                                No color variants added. Product will use generic gallery images.
                            </p>
                        )}
                    </div>
                </div>

                {/* Specifications */}
                <div className="space-y-4">
                  <FormLabel>Technical Specifications</FormLabel>
                  {specFields.map((field, index) => (
                    <div key={field.id} className="flex gap-2">
                      <FormField control={form.control} name={`specifications.${index}.name`} render={({ field }) => (
                          <FormItem className="flex-grow"><FormControl><Input {...field} placeholder="e.g. Material" /></FormControl></FormItem>
                      )}/>
                      <FormField control={form.control} name={`specifications.${index}.value`} render={({ field }) => (
                          <FormItem className="flex-grow"><FormControl><Input {...field} placeholder="e.g. Polycarbonate" /></FormControl></FormItem>
                      )}/>
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeSpec(index)} className="shrink-0"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={() => appendSpec({ name: '', value: '' })}><PlusCircle className="mr-2 h-4 w-4" /> Add Spec</Button>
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
