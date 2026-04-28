'use client';

import { useParams } from 'next/navigation';
import ProductCard from '@/components/store/product-card';
import { useProducts } from '@/context/product-context';
import type { Product } from '@/lib/types';
import { PackageOpen, Headphones, BatteryCharging, Puzzle } from 'lucide-react';

const protectionTypes = ['cases', 'tempered glasses', 'camera lens', 'straps', 'pop sockets'];
const soundTypes = ['tws', 'neckbands', 'mini speakers', 'speakers', 'sound bars'];

const BrandLogo = ({ brand }: { brand: string }) => {
  const logos: { [key: string]: React.ReactNode } = {
    Apple: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 fill-current">
        <title>Apple</title>
        <path d="M12.15,2.52a4.34,4.34,0,0,0-4,4.46c0,2.83,2.44,4,2.44,4s-2.62,1.26-2.62,4.33a4.7,4.7,0,0,0,5,4.69,4.38,4.38,0,0,0,4.3-4.52c0-2.81-2.43-4-2.43-4s2.61-1.29,2.61-4.36A4.47,4.47,0,0,0,12.15,2.52Zm1.6,15.05a2.1,2.1,0,0,1-2.09-2.21,2.13,2.13,0,0,1,2.09-2.23,2.12,2.12,0,0,1,2.1,2.23A2.11,2.11,0,0,1,13.75,17.57Zm-1.54-10a2.23,2.23,0,0,1,1.52-2.31,2.45,2.45,0,0,0-1.52.1,2.19,2.19,0,0,0-1.33,2.11A2.21,2.21,0,0,0,12.21,7.57Z"/>
      </svg>
    ),
    Samsung: (
       <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-6 w-auto fill-current">
        <title>Samsung</title>
        <path d="M0 5.494h4.033l6.335 10.916V5.494H14.4v13.012h-4.033L3.982 7.59v10.916H0zM24 16.52v-2.138c-2.38.38-3.955-1.12-3.955-3.882s1.575-4.262 3.955-3.882V4.502c-4.485-.758-7.56 1.743-7.56 5.952 0 4.133 3.075 6.709 7.56 5.952"/>
      </svg>
    ),
    Google: (
      <svg role="img" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" className="h-7 w-7">
        <title>Google</title>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
      </svg>
    ),
    OnePlus: (
       <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-9 w-auto">
        <title>OnePlus</title>
        <path d="M22.49.03H1.53v23.94h20.96V.03zM12.01 21.9c-5.44 0-9.85-4.41-9.85-9.85s4.41-9.85 9.85-9.85c1.22 0 2.38.22 3.45.63V3.1h1.85v4.28a9.785 9.785 0 012.1 2.1h4.28v1.85h-4.28c.19 1.1.29 2.24.29 3.42h2.46v1.85h-2.46a9.792 9.792 0 01-1.6 3.45l2.01 2.01-1.3 1.3-2.01-2.01a9.77 9.77 0 01-2.98 1.6v2.46h-1.84V19.8a9.81 9.81 0 01-3.45-1.52v1.84zm0-1.85c4.42 0 8-3.58 8-8s-3.58-8-8-8-8 3.58-8 8 3.58 8 8 8zm-.92-11.85h1.84v5.85h-1.84z" fill="#F40000"/>
      </svg>
    ),
    'JusttCase Audio': ( <Headphones className="h-8 w-8 text-current" /> ),
    'Charging': ( <BatteryCharging className="h-8 w-8 text-current" /> ),
    'Accessories': ( <Puzzle className="h-8 w-8 text-current" /> )
  };

  return logos[brand] || <span>{brand}</span>;
}


export default function FilteredProductsPage() {
  const params = useParams<{ filter: string }>();
  const { products } = useProducts();

  const filter = params.filter ? decodeURIComponent(params.filter) : 'all';

  const getFilteredProducts = (): Product[] => {
    const lowerCaseFilter = filter.toLowerCase();
    if (lowerCaseFilter === 'protection') {
      return products.filter(p => p.type && protectionTypes.includes(p.type.toLowerCase()));
    }
    if (lowerCaseFilter === 'sound') {
      return products.filter(p => p.type && soundTypes.includes(p.type.toLowerCase()));
    }
    if (lowerCaseFilter === 'gadgets') {
         return products.filter(p => p.type && !protectionTypes.includes(p.type.toLowerCase()) && !soundTypes.includes(p.type.toLowerCase()));
    }
    // Filter by specific type, e.g., 'cases'
    return products.filter(p => p.type?.toLowerCase().replace(/\s/g, '-') === lowerCaseFilter);
  };

  const filteredProducts = getFilteredProducts();
  const title = filter.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const brands = [...new Set(filteredProducts.map(p => p.category))].sort();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Explore our collection of {title.toLowerCase()}.
        </p>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="space-y-16">
          {brands.map(brand => (
            <section key={brand}>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-muted">
                    <BrandLogo brand={brand} />
                </div>
                <h2 className="font-headline text-3xl font-bold">{brand}</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredProducts.filter(p => p.category === brand).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="text-center mt-16 flex flex-col items-center">
          <PackageOpen className="mx-auto h-24 w-24 text-muted-foreground/50" />
          <h2 className="mt-6 text-2xl font-semibold">No Products Found</h2>
          <p className="mt-2 text-muted-foreground">
            There are currently no products available in the "{title}" category.
          </p>
        </div>
      )}
    </div>
  );
}
