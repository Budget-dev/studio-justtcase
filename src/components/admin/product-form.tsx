'use client';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useProducts } from '@/context/product-context';
import { useStorage } from '@/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import type { Product } from '@/lib/types';
import { useEffect, useState, useRef } from 'react';
import { Loader2, PlusCircle, Trash2, Image as ImageIcon, Upload } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Brand is required.'),
  type: z.string().optional(),
  imageUrl: z.string().optional(), // Now updated via file upload
  imageHint: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
  images: z.array(z.object({ url: z.string().url('Please enter a valid image URL.') })).optional(),
  videoUrl: z.string().url().optional().or(z.literal('')),
  specifications: z.array(z.object({ name: z.string().min(1), value: z.string().min(1) })).optional(),
  offer: z.string().optional(),
  coupon: z.string().optional(),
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
  const storage = useStorage();
  const [isSaving, setIsSaving] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
      coupon: '',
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
              coupon: product.coupon || '',
              couponDiscountType: product.couponDiscountType || 'percentage',
              couponDiscountValue: product.couponDiscountValue || 0,
          });
          setPreviewUrl(product.imageUrl);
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
              coupon: '',
              couponDiscountType: 'percentage',
              couponDiscountValue: 0,
          });
          setPreviewUrl(null);
      }
      setSelectedFile(null);
    }
  }, [product, open, form, prefilledType]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const storageRef = ref(storage, `products/main-images/${uuidv4()}-${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    return getDownloadURL(snapshot.ref);
  };

  const onSubmit = async (data: ProductFormValues) => {
    setIsSaving(true);
    try {
        let finalImageUrl = product?.imageUrl || '';

        if (selectedFile) {
          finalImageUrl = await uploadImage(selectedFile);
        } else if (!product && !selectedFile) {
          toast({ variant: 'destructive', title: 'Error', description: 'Please select a product image.' });
          setIsSaving(false);
          return;
        }

        const productData = {
          ...data,
          imageUrl: finalImageUrl,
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
        console.error("Failed to save product", error);
        toast({
          variant: 'destructive',
          title: 'Error Saving Product',
          description: error.message || 'There was an issue saving the product.'
        });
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
            Enter the details for the product. Upload an image from your device.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col max-h-[70vh]">
            <ScrollArea className="flex-grow p-1 pr-3">
              <div className="space-y-4">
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
                      <FormItem>
                        <FormLabel>Brand</FormLabel>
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
                <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="ratingText" render={({ field }) => (
                  <FormItem><FormLabel>Rating Text</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="imageHint" render={({ field }) => (
                    <FormItem><FormLabel>Image Hint</FormLabel><FormControl><Input placeholder="e.g. phone case" {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
              </div>
              
              <div className="space-y-4 border p-4 rounded-md">
                <h3 className="font-semibold text-sm">Product Image</h3>
                <div className="flex flex-col gap-4">
                  <FormLabel>Upload Product Image</FormLabel>
                  <div className="flex items-center gap-4">
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-grow flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-6 cursor-pointer hover:bg-muted transition-colors"
                    >
                      <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">Click to select an image</p>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                    {previewUrl && (
                      <div className="relative h-24 w-24 rounded border overflow-hidden flex-shrink-0">
                        <img src={previewUrl} alt="Preview" className="object-cover h-full w-full" />
                      </div>
                    )}
                  </div>
                  {selectedFile && <p className="text-xs text-muted-foreground">Selected: {selectedFile.name}</p>}
                </div>
                
                <div className="space-y-4 mt-6">
                  <FormLabel>Additional Image URLs</FormLabel>
                  {imageFields.map((field, index) => (
                    <div key={field.id} className="flex gap-2 items-start">
                      <FormField
                          control={form.control}
                          name={`images.${index}.url`}
                          render={({ field }) => (
                              <FormItem className="flex-grow">
                                  <FormControl>
                                      <Input placeholder="https://example.com/extra-image.jpg" {...field} />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                      />
                      {form.watch(`images.${index}.url`) && (
                        <div className="relative h-10 w-10 rounded border overflow-hidden flex-shrink-0">
                          <img src={form.watch(`images.${index}.url`)} alt="Preview" className="object-cover h-full w-full" />
                        </div>
                      )}
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeImage(index)} className="shrink-0"><Trash2 className="h-4 w-4" /></Button>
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

              <div className="space-y-4 border p-4 rounded-md">
                <h3 className="font-semibold text-sm">Product-Specific Discount</h3>
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="offer" render={({ field }) => (
                      <FormItem><FormLabel>Offer Text (Visible to users)</FormLabel><FormControl><Input placeholder="e.g. 20% Off" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                  <FormField control={form.control} name="coupon" render={({ field }) => (
                      <FormItem><FormLabel>Coupon Code</FormLabel><FormControl><Input placeholder="e.g. SAVE20" {...field} className="uppercase" /></FormControl><FormMessage /></FormItem>
                  )}/>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <FormField control={form.control} name="couponDiscountType" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Discount Type</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="percentage">Percentage (%)</SelectItem>
                            <SelectItem value="fixed">Fixed Amount (₹)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                  )}/>
                  <FormField control={form.control} name="couponDiscountValue" render={({ field }) => (
                      <FormItem><FormLabel>Discount Value</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                  )}/>
                </div>
              </div>

              </div>
            </ScrollArea>
            <DialogFooter className="pt-4 border-t flex-shrink-0">
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isSaving}>
                    {isSaving ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (product ? 'Save Changes' : 'Create Product')}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductForm;
