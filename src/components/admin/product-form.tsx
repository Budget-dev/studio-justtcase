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
import { useStorage } from '@/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import type { Product, ColorVariant } from '@/lib/types';
import { useEffect, useState, useMemo } from 'react';
import { Loader2, PlusCircle, Trash2, Upload, Search, Smartphone, Image as ImageIcon, Palette, X } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { SUPPORTED_DEVICES } from '@/lib/devices';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Brand is required.'),
  type: z.string().optional(),
  imageUrl: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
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
    colorName: z.string().min(1),
    colorCode: z.string().min(1),
    images: z.array(z.string()).default([]),
    active: z.boolean().default(true),
  })).optional().default([]),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product;
  prefilledType?: string;
}

const BRANDS = ['Apple', 'Samsung', 'Google', 'OnePlus', 'JusttCase Audio', 'Charging', 'Accessories', 'Other'];

const ProductForm = ({ open, onOpenChange, product, prefilledType }: ProductFormProps) => {
  const { addProduct, updateProduct } = useProducts();
  const storage = useStorage();
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const [modelSearch, setModelModelSearch] = useState('');
  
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
      ratingText: 'Rated 5 Stars',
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

  const { fields: specFields, append: appendSpec, remove: removeSpec } = useFieldArray({
    control: form.control,
    name: 'specifications'
  });

  const { fields: colorFields, append: appendColor, remove: removeColor } = useFieldArray({
    control: form.control,
    name: 'colors'
  });
  
  useEffect(() => {
    if (open) {
      setMainImageFile(null);
      setMainImagePreview(product?.imageUrl || null);
      if (product) {
          form.reset({
              ...product,
              type: product.type || '',
              videoUrl: product.videoUrl || '',
              specifications: product.specifications || [],
              offer: product.offer || '',
              compatibleModels: product.compatibleModels || [],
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
              ratingText: 'Rated 5 Stars',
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

  const handleVariantImageUpload = async (colorIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    toast({ title: "Uploading images...", description: "Please wait while variant images are being stored." });
    
    try {
        const uploadPromises = Array.from(files).map(file => uploadFile(file, 'variants'));
        const urls = await Promise.all(uploadPromises);
        
        const currentColors = form.getValues('colors') || [];
        const currentImages = currentColors[colorIndex].images || [];
        
        form.setValue(`colors.${colorIndex}.images`, [...currentImages, ...urls]);
        toast({ title: "Images uploaded successfully!" });
    } catch (error: any) {
        toast({ variant: "destructive", title: "Upload Failed", description: error.message });
    }
  };

  const removeVariantImage = (colorIndex: number, imageIndex: number) => {
    const currentColors = form.getValues('colors') || [];
    const updatedImages = currentColors[colorIndex].images.filter((_, i) => i !== imageIndex);
    form.setValue(`colors.${colorIndex}.images`, updatedImages);
  };

  const onSubmit = async (data: ProductFormValues) => {
    setIsSaving(true);
    try {
        let finalImageUrl = product?.imageUrl || '';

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
      if (brandModels.length > 0) result.push({ brand, models: brandModels });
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

                <div className="space-y-4 border p-4 rounded-md bg-muted/20">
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
                            <input type="file" accept="image/*" onChange={handleMainImageChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                        </div>
                        <div className="flex-1 space-y-2">
                            <p className="text-sm font-medium">Upload Image</p>
                            <p className="text-xs text-muted-foreground">Select a high-quality product image (JPG, PNG, WEBP).</p>
                            <Button type="button" variant="outline" size="sm" onClick={() => document.getElementById('main-image-input')?.click()}>
                                <Upload className="mr-2 h-4 w-4" /> Choose File
                            </Button>
                            <input id="main-image-input" type="file" accept="image/*" onChange={handleMainImageChange} className="hidden" />
                            {mainImageFile && <p className="text-xs text-green-600 font-medium">Selected: {mainImageFile.name}</p>}
                        </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                      <FormField control={form.control} name="videoUrl" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Video URL (Optional)</FormLabel>
                            <FormControl><Input {...field} placeholder="https://youtube.com/..." /></FormControl>
                            <FormDescription>Link to a video from YouTube or Cloudinary.</FormDescription>
                        </FormItem>
                      )}/>
                  </div>
                </div>

                <div className="space-y-4 border p-4 rounded-md bg-accent/5 border-accent/20">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Palette className="h-5 w-5 text-accent" />
                            <h3 className="font-bold text-sm">Color Variants</h3>
                        </div>
                        <Button type="button" size="sm" onClick={() => appendColor({ colorName: '', colorCode: '#000000', images: [], active: true })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Color
                        </Button>
                    </div>
                    
                    <div className="space-y-6">
                        {colorFields.map((field, idx) => (
                            <div key={field.id} className="p-4 border rounded-lg bg-background space-y-4 relative">
                                <Button 
                                    type="button" 
                                    variant="ghost" 
                                    size="icon" 
                                    className="absolute top-2 right-2 text-destructive"
                                    onClick={() => removeColor(idx)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name={`colors.${idx}.colorName`} render={({ field }) => (
                                        <FormItem><FormLabel>Color Name</FormLabel><FormControl><Input placeholder="e.g. Jet Black" {...field} /></FormControl></FormItem>
                                    )}/>
                                    <FormField control={form.control} name={`colors.${idx}.colorCode`} render={({ field }) => (
                                        <FormItem><FormLabel>Color Code</FormLabel><FormControl><Input type="color" {...field} className="h-10" /></FormControl></FormItem>
                                    )}/>
                                </div>
                                
                                <div className="space-y-2">
                                    <FormLabel>Variant Images</FormLabel>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {form.watch(`colors.${idx}.images`)?.map((url, imgIdx) => (
                                            <div key={imgIdx} className="relative h-16 w-16 rounded border overflow-hidden">
                                                <Image src={url} alt="Variant" fill className="object-cover" />
                                                <button 
                                                    type="button"
                                                    onClick={() => removeVariantImage(idx, imgIdx)}
                                                    className="absolute top-0 right-0 bg-destructive text-white rounded-bl p-0.5"
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </div>
                                        ))}
                                        <label className="h-16 w-16 flex flex-col items-center justify-center border-2 border-dashed rounded cursor-pointer hover:bg-muted/50 transition-colors">
                                            <Upload className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-[10px] text-muted-foreground mt-1">Upload</span>
                                            <input 
                                                type="file" 
                                                multiple 
                                                accept="image/*" 
                                                className="hidden" 
                                                onChange={(e) => handleVariantImageUpload(idx, e)} 
                                            />
                                        </label>
                                    </div>
                                </div>

                                <FormField control={form.control} name={`colors.${idx}.active`} render={({ field }) => (
                                    <FormItem className="flex items-center gap-2 space-y-0">
                                        <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                        <FormLabel className="text-xs">Active color</FormLabel>
                                    </FormItem>
                                )}/>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4 border p-4 rounded-md bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800">
                    <div className="flex items-center gap-2 mb-2">
                        <Smartphone className="h-5 w-5 text-blue-600" />
                        <h3 className="font-bold text-sm text-blue-800 dark:text-blue-200">Device Compatibility</h3>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search models (e.g. S24, iPhone 16)..." 
                            className="pl-9"
                            value={modelSearch}
                            onChange={(e) => setModelModelSearch(e.target.value)}
                        />
                    </div>
                    
                    <div className="mt-4">
                        <p className="text-xs font-semibold mb-2 uppercase tracking-wider text-muted-foreground">Selected Models:</p>
                        <div className="flex flex-wrap gap-2 min-h-[40px] p-2 bg-background border rounded-md">
                            {form.watch('compatibleModels')?.length === 0 ? (
                                <span className="text-xs text-muted-foreground italic">No specific models selected. This product will show for everyone.</span>
                            ) : (
                                form.watch('compatibleModels')?.map(model => (
                                    <Badge key={model} variant="secondary" className="gap-1 pr-1">
                                        {model}
                                        <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => toggleModel(model)} />
                                    </Badge>
                                ))
                            )}
                        </div>
                    </div>

                    <ScrollArea className="h-60 mt-4 border rounded-md p-2 bg-background">
                        <div className="space-y-4">
                            {filteredModels.map(group => (
                                <div key={group.brand} className="space-y-1">
                                    <h4 className="text-xs font-bold text-muted-foreground bg-muted/30 px-2 py-1 rounded">{group.brand}</h4>
                                    <div className="grid grid-cols-2 gap-1">
                                        {group.models.map(model => {
                                            const isSelected = form.watch('compatibleModels')?.includes(model);
                                            return (
                                                <Button
                                                    key={model}
                                                    type="button"
                                                    variant={isSelected ? "default" : "ghost"}
                                                    size="sm"
                                                    className="justify-start text-xs h-8"
                                                    onClick={() => toggleModel(model)}
                                                >
                                                    {model}
                                                </Button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                <div className="space-y-4 border p-4 rounded-md bg-yellow-50/50 dark:bg-yellow-900/10 border-yellow-100 dark:border-yellow-800">
                    <h3 className="font-bold text-sm text-yellow-800 dark:text-yellow-200">Coupon Details</h3>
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
                            <FormLabel>Show coupon on product page?</FormLabel>
                        </FormItem>
                    )}/>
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
