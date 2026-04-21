'use client';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  Bell,
  Home,
  Package,
  ShoppingCart,
  Users,
  ShieldAlert,
  ArrowLeftRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserNav } from '@/components/auth/user-nav';
import { Skeleton } from '@/components/ui/skeleton';
import { Logo } from '@/components/logo';

const ADMIN_EMAIL = 'thejusttcase@gmail.com';

const navLinks = [
  { href: '/justtcaseadmin', label: 'Dashboard', icon: Home },
  { href: '/justtcaseadmin/products', label: 'Products', icon: Package },
  { href: '/justtcaseadmin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/justtcaseadmin/users', label: 'Customers', icon: Users },
  { href: '/justtcaseadmin/rto', label: 'RTO', icon: ArrowLeftRight },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading) {
    return (
      <div className="flex min-h-screen w-full">
        <div className="hidden border-r bg-muted/40 md:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
              <Skeleton className="h-8 w-32" />
            </div>
            <div className="flex-1">
              <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full mb-2" />
                ))}
              </nav>
            </div>
          </div>
        </div>
        <div className="flex flex-col flex-1">
          <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <div className="w-full flex-1">
                <Skeleton className="h-8 w-1/2" />
            </div>
            <Skeleton className="h-8 w-8 rounded-full" />
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <Skeleton className="h-screen w-full" />
          </main>
        </div>
      </div>
    );
  }

  if (user && user.email !== ADMIN_EMAIL) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center bg-background">
        <ShieldAlert className="h-16 w-16 text-destructive mb-4" />
        <h1 className="font-headline text-4xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground mt-2">You do not have permission to view this page.</p>
        <Button onClick={() => router.push('/')} className="mt-6">
          Go to Homepage
        </Button>
      </div>
    );
  }

  if (user && user.email === ADMIN_EMAIL) {
    return (
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <div className="hidden border-r bg-muted/40 md:block">
          <div className="flex h-full max-h-screen flex-col gap-2">
            <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
              <Link href="/" className="flex items-center gap-2 font-semibold">
                <Logo />
              </Link>
            </div>
            <div className="flex-1">
              <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
             {/* Mobile Sidebar can be added here if needed */}
            <div className="w-full flex-1">
              {/* Optional: Add search or other header items */}
            </div>
            <UserNav />
          </header>
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-muted/20">
            {children}
          </main>
        </div>
      </div>
    );
  }
  
  // Fallback for non-logged-in user before redirect
  return (
     <div className="flex justify-center items-center h-screen">
        <Skeleton className="w-full max-w-4xl h-96" />
      </div>
  )
}
