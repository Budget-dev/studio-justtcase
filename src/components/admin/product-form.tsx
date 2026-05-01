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
import type { Product } from '@/lib/types';
import { useEffect, useRef, useState } from 'react';
import { Loader2, PlusCircle, Trash2, Upload } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { useFirebaseApp } from '@/firebase';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  price: z.coerce.number().positive('Price must be a positive number.'),
  category: z.string().min(1, 'Brand is required.'),
  type: z.string().optional(),
  imageUrl: z.any().refine(val => (typeof val === 'string' && val.length > 0) || val instanceof File, { message: 'Main image is required.' }),
  imageHint: z.string().optional(),
  ratingText: z.string().min(1, 'Rating text is required.'),
  images: z.array(z.object({ url: z.any() })).optional(),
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

const ImageUploadField = ({ value, onChange }: { value: File | string | null, onChange: (file: File) => void }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (value instanceof File) {
            const objectUrl = URL.createObjectURL(value);
            setPreview(objectUrl);
            return () => URL.revokeObjectURL(objectUrl);
        } else if (typeof value === 'string') {
            setPreview(value);
        } else {
            setPreview(null);
        }
    }, [value]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onChange(file);
        }
    };

    return (
        <div>
            <input type="file" accept="image/*" ref={inputRef} onChange={handleFileChange} className="hidden" />
            <div 
                className={cn(
                    "w-full h-32 border-2 border-dashed rounded-md flex items-center justify-center text-muted-foreground cursor-pointer hover:border-primary hover:text-primary transition-colors",
                    preview && 'p-2 border-solid'
                )}
                onClick={() => inputRef.current?.click()}
            >
                {preview ? (
                    <div className="relative w-full h-full">
                        <Image src={preview} alt="Preview" fill className="object-contain rounded-md" />
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-2">
                        <Upload className="h-6 w-6" />
                        <span>Click to upload</span>
                    </div>
                )}
            </div>
        </div>
    );
};

const ProductForm = ({ open, onOpenChange, product, prefilledType }: ProductFormProps) => {
  const { addProduct, updateProduct } = useProducts();
  const [isUploading, setIsUploading] = useState(false);
  const app = useFirebaseApp();
  const storage = getStorage(app);
  const { toast } = useToast();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      category: '',
      type: '',
      imageUrl: null,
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
              imageUrl: null,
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

  const uploadFile = async (file: File) => {
      const fileExtension = file.name.split('.').pop();
      const fileName = `${uuidv4()}.${fileExtension}`;
      const storageRef = ref(storage, `products/${fileName}`);
      await uploadBytes(storageRef, file);
      return getDownloadURL(storageRef);
  };

  const onSubmit = async (data: ProductFormValues) => {
    setIsUploading(true);
    try {
        let mainImageUrl = data.imageUrl;
        if (mainImageUrl instanceof File) {
            mainImageUrl = await uploadFile(mainImageUrl);
        }

        const additionalImageUrls = await Promise.all(
            (data.images || []).map(async (image) => {
                if (image.url instanceof File) {
                    return uploadFile(image.url);
                }
                return image.url;
            })
        );
        
        const productData = {
          ...data,
          imageUrl: mainImageUrl,
          images: additionalImageUrls,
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
        console.error("Failed to upload images or save product", error);
        toast({
          variant: 'destructive',
          title: 'Error Saving Product',
          description: error.message || 'There was an issue uploading your images or saving the product. Please check your connection and try again.'
        });
    } finally {
        setIsUploading(false);
    }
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
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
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
              <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                      <FormItem>
                          <FormLabel>Main Image</FormLabel>
                          <FormControl>
                              <ImageUploadField 
                                  value={field.value} 
                                  onChange={(file) => field.onChange(file)} 
                              />
                          </FormControl>
                          <FormMessage />
                      </FormItem>
                  )}
              />
              
              <div>
                <FormLabel>Additional Images</FormLabel>
                <div className="space-y-2 mt-2">
                  {imageFields.map((field, index) => (
                    <div key={field.id} className="flex items-center gap-2">
                      <FormField
                          control={form.control}
                          name={`images.${index}.url`}
                          render={({ field }) => (
                              <FormItem className="flex-grow">
                                  <FormControl>
                                      <ImageUploadField 
                                          value={field.value} 
                                          onChange={(file) => field.onChange(file)} 
                                      />
                                  </FormControl>
                                  <FormMessage />
                              </FormItem>
                          )}
                          />
                      <Button type="button" variant="destructive" size="icon" onClick={() => removeImage(index)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  ))}
                  <Button type="button" variant="outline" size="sm" onClick={() => appendImage({ url: null })}><PlusCircle className="mr-2 h-4 w-4" /> Add Image</Button>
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
            <DialogFooter className="pt-4 border-t flex-shrink-0">
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isUploading}>
                    {isUploading ? (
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