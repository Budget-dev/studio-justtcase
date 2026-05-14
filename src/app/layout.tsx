import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/context/cart-context';
import { ProductProvider } from '@/context/product-context';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { FirebaseClientProvider } from '@/firebase';
import WhatsAppButton from '@/components/whatsapp-button';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Justtcase',
  description: 'Your one-stop shop for premium phone cases and accessories.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22 fill=%22%23CCAC19%22 font-family=%22serif%22 font-weight=%22bold%22>JC</text></svg>',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <ProductProvider>
            <CartProvider>
              <div className="flex min-h-screen flex-col">
                <Suspense fallback={<div className="h-16 w-full bg-background border-b" />}>
                  <Header />
                </Suspense>
                <main className="flex-grow">{children}</main>
                <Footer />
                <WhatsAppButton />
              </div>
              <Toaster />
            </CartProvider>
          </ProductProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
