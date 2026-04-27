'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import {
  addDocumentNonBlocking,
  updateDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  getProductById: (productId: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const firestore = useFirestore();

  const productsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'products');
  }, [firestore]);

  const { data: productsData } = useCollection<Product>(productsQuery);
  const products = productsData || [];

  const addProduct = (productData: Omit<Product, 'id'>) => {
    if (!productsQuery) return;
    addDocumentNonBlocking(productsQuery, productData);
    toast({
        title: 'Product Added',
        description: `${productData.name} has been successfully added.`,
    })
  };

  const updateProduct = (updatedProduct: Product) => {
    if (!firestore) return;
    const { id, ...data } = updatedProduct;
    if (!id) {
        console.error("Update failed: product ID is missing.");
        return;
    }
    const productRef = doc(firestore, 'products', id);
    updateDocumentNonBlocking(productRef, data);
    toast({
        title: 'Product Updated',
        description: `${updatedProduct.name} has been successfully updated.`,
    })
  };

  const deleteProduct = (productId: string) => {
    if (!firestore) return;
    const productName = products.find(p => p.id === productId)?.name || 'Product';
    const productRef = doc(firestore, 'products', productId);
    deleteDocumentNonBlocking(productRef);
    toast({
        title: 'Product Deleted',
        description: `${productName} has been deleted.`,
        variant: 'destructive',
    })
  };
  
  const getProductById = (productId: string) => {
    return products.find(p => p.id === productId);
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, getProductById }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
