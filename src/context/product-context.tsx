'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { mockProducts } from '@/lib/mock-data'; // Using mock data
import { v4 as uuidv4 } from 'uuid';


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
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct = { ...productData, id: uuidv4() };
    setProducts(prevProducts => [newProduct, ...prevProducts]);
    toast({
        title: 'Product Added',
        description: `${productData.name} has been successfully added.`,
    });
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prevProducts => 
      prevProducts.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
    toast({
        title: 'Product Updated',
        description: `${updatedProduct.name} has been successfully updated.`,
    });
  };

  const deleteProduct = (productId: string) => {
    const productName = products.find(p => p.id === productId)?.name || 'Product';
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
    toast({
        title: 'Product Deleted',
        description: `${productName} has been deleted.`,
        variant: 'destructive',
    });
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
