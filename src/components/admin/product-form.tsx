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
import { Checkbox } from '@/components/ui/checkbox';
import { useProducts } from '@/context/product-context';
import { useStorage } from '@/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import type { Product } from '@/lib/types';
import { useEffect, useState, useMemo } from 'react';
import { Loader2, PlusCircle, Trash2, Upload, X, Search, Smartphone, Image as ImageIcon } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { SUPPORTED_DEVICES } from '@/lib/devices';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Brand is required.'),
  type: z.string().optional(),
  imageUrl: z.string().optional(), // Now optional as we handle via state
  imageHint: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
  images: z.array(z.string().url()).optional(),
  videoUrl: z.string().url().optional().or(z.literal('')),
  specifications: z.array(z.object({ name: z.string().min(1), value: z.string().min(1) })).optional(),
  offer: z.string().optional(),
  compatibleModels: z.array(z.string()).optional().default([]),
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
  const storage = useStorage();
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const [modelSearch, setModelModelSearch] = useState('');
  
  // File upload states
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(null);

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
      compatibleModels: [],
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
      setMainImageFile(null);
      setMainImagePreview(product?.imageUrl || null);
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
              compatibleModels: product.compatibleModels || [],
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
              compatibleModels: [],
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

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setMainImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadFile = async (file: File, path: string) => {
    if (!storage) throw new Error("Storage not initialized");
    const storageRef = ref(storage, `${path}/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  };

  const onSubmit = async (data: ProductFormValues) => {
    setIsSaving(true);
    try {
        let finalImageUrl = product?.imageUrl || '';

        // Upload main image if changed
        if (mainImageFile) {
            finalImageUrl = await uploadFile(mainImageFile, 'products');
        }

        const productData = {
            ...data,
            imageUrl: finalImageUrl,
        };

        if (product) {
          updateProduct({ ...product, ...productData, id: product.id });
          toast({ title: 'Product Updated' });
        } else {
          if (!finalImageUrl) {
              toast({ variant: 'destructive', title: 'Image Required', description: 'Please upload a product image.' });
              setIsSaving(false);
              return;
          }
          addProduct(productData as Omit<Product, 'id'>);
          toast({ title: 'Product Created' });
        }
        onOpenChange(false);
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Error Saving Product', description: error.message });
    } finally {
        setIsSaving(false);
    }
  };

  const filteredModels = useMemo(() => {
    const search = modelSearch.toLowerCase();
    const result: { brand: string; models: string[] }[] = [];
    
    Object.entries(SUPPORTED_DEVICES).forEach(([brand, models]) => {
      const brandModels = models.filter(m => m.toLowerCase().includes(search));
      if (brandModels.length > 0) {
        result.push({ brand, models: brandModels });
      }
    });
    return result;
  }, [modelSearch]);

  const toggleModel = (model: string) => {
    const current = form.getValues('compatibleModels') || [];
    if (current.includes(model)) {
      form.setValue('compatibleModels', current.filter(m => m !== model));
    } else {
      form.setValue('compatibleModels', [...current, model]);
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          <DialogDescription>Manage content, images, and device compatibility.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col max-h-[80vh]">
            <ScrollArea className="flex-grow p-1 pr-3">
              <div className="space-y-8">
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

                {/* Compatibility Models */}
                <div className="space-y-4 border p-4 rounded-md bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800">
                    <div className="flex items-center gap-2 mb-2">
                        <Smartphone className="h-5 w-5 text-blue-600" />
                        <h3 className="font-bold text-base text-blue-900 dark:text-blue-100">Compatible Models</h3>
                    </div>
                    
                    <div className="relative mb-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search models (e.g. iPhone 16)" 
                            value={modelSearch} 
                            onChange={(e) => setModelModelSearch(e.target.value)}
                            className="pl-9 bg-background"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4 min-h-[40px] p-2 border rounded-md bg-background">
                        {form.watch('compatibleModels')?.length === 0 ? (
                            <span className="text-sm text-muted-foreground italic">No models selected. Compatible with everything?</span>
                        ) : (
                            form.watch('compatibleModels').map(model => (
                                <Badge key={model} variant="secondary" className="flex items-center gap-1">
                                    {model}
                                    <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => toggleModel(model)} />
                                </Badge>
                            ))
                        )}
                    </div>

                    <ScrollArea className="h-[200px] border rounded-md bg-background p-4">
                        <div className="space-y-6">
                            {filteredModels.map(({ brand, models }) => (
                                <div key={brand} className="space-y-2">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{brand}</h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                        {models.map(model => (
                                            <label key={model} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted cursor-pointer transition-colors">
                                                <Checkbox 
                                                    checked={form.watch('compatibleModels')?.includes(model)} 
                                                    onCheckedChange={() => toggleModel(model)}
                                                />
                                                <span className="text-sm">{model}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                            {filteredModels.length === 0 && (
                                <p className="text-center text-muted-foreground py-8">No matching models found.</p>
                            )}
                        </div>
                    </ScrollArea>
                </div>

                {/* Media Section */}
                <div className="space-y-6 border p-4 rounded-md bg-muted/20">
                  <div className="space-y-4">
                    <FormLabel>Product Main Image *</FormLabel>
                    <div className="flex flex-col sm:flex-row gap-6 items-start">
                        <div className="relative h-40 w-40 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden bg-background group">
                            {mainImagePreview ? (
                                <>
                                    <Image src={mainImagePreview} alt="Preview" fill className="object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Upload className="h-8 w-8 text-white" />
                                    </div>
                                </>
                            ) : (
                                <ImageIcon className="h-10 w-10 text-muted-foreground/40" />
                            )}
                            <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleMainImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>
                        <div className="flex-1 space-y-2">
                            <p className="text-sm font-medium">Upload Image</p>
                            <p className="text-xs text-muted-foreground">Select a high-quality product image. Supported formats: JPG, PNG, WEBP.</p>
                            <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById('main-image-input')?.click()}>
                                <Upload className="mr-2 h-4 w-4" /> Choose File
                            </Button>
                            <input 
                                id="main-image-input"
                                type="file" 
                                accept="image/*" 
                                onChange={handleMainImageChange}
                                className="hidden"
                            />
                            {mainImageFile && <p className="text-xs text-green-600 font-medium">New image selected: {mainImageFile.name}</p>}
                        </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                      <FormField control={form.control} name="videoUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Video URL (Optional)</FormLabel>
                            <FormControl><Input {...field} placeholder="https://..." /></FormControl>
                            <FormDescription>Embed a product video from YouTube or Cloudinary.</FormDescription>
                        </FormItem>
                      )}/>
                  </div>
                </div>

                {/* Color Variants */}
                <div className="space-y-4 border p-4 rounded-md bg-accent/5 border-accent/20">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold text-sm text-accent-foreground">Color Variants</h3>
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
                                    <FormLabel>Variant Image URLs</FormLabel>
                                    <div className="flex flex-col gap-2">
                                        {form.watch(`colors.${index}.images`)?.map((url, imgIdx) => (
                                            <div key={imgIdx} className="flex gap-2">
                                                <Input 
                                                    value={url} 
                                                    onChange={(e) => {
                                                        const current = form.getValues(`colors.${index}.images`);
                                                        current[imgIdx] = e.target.value;
                                                        form.setValue(`colors.${index}.images`, [...current]);
                                                    }}
                                                    placeholder="https://..."
                                                />
                                                <Button type="button" variant="destructive" size="icon" onClick={() => {
                                                    const current = form.getValues(`colors.${index}.images`);
                                                    form.setValue(`colors.${index}.images`, current.filter((_, i) => i !== imgIdx));
                                                }}><Trash2 className="h-4 w-4" /></Button>
                                            </div>
                                        ))}
                                        <Button type="button" variant="outline" size="sm" onClick={() => {
                                            const current = form.getValues(`colors.${index}.images`) || [];
                                            form.setValue(`colors.${index}.images`, [...current, '']);
                                        }}><PlusCircle className="mr-2 h-4 w-4" /> Add Image URL</Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Coupons */}
                <div className="space-y-4 border p-4 rounded-md bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-800">
                    <h3 className="font-bold text-sm text-yellow-800 dark:text-yellow-200">Product Specific Coupon</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name="couponCode" render={({ field }) => (
                            <FormItem><FormLabel>Coupon Code</FormLabel><FormControl><Input {...field} placeholder="e.g. FLAT50" className="uppercase" /></FormControl></FormItem>
                        )}/>
                        <FormField control={form.control} name="couponDiscount" render={({ field }) => (
                            <FormItem><FormLabel>Discount Label</FormLabel><FormControl><Input {...field} placeholder="e.g. 50% OFF" /></FormControl></FormItem>
                        )}/>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="couponDiscountType" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Calculation Type</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                                        <SelectItem value="fixed">Fixed Amount (₹)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name="couponDiscountValue" render={({ field }) => (
                            <FormItem><FormLabel>Discount Value</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl></FormItem>
                        )}/>
                    </div>
                    <FormField control={form.control} name="showCoupon" render={({ field }) => (
                        <FormItem className="flex items-center gap-2 space-y-0">
                            <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                            <FormLabel>Show coupon prominently on product page?</FormLabel>
                        </FormItem>
                    )}/>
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