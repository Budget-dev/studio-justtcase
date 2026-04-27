'use client';
import { useUser } from '@/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  ShieldAlert,
  ArrowLeftRight,
  Shield,
  Headphones,
  HardDrive,
  Package2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserNav } from '@/components/auth/user-nav';
import { Skeleton } from '@/components/ui/skeleton';
import { Logo } from '@/components/logo';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

const ADMIN_EMAIL = 'thejusttcase@gmail.com';

const navLinks = [
  { href: '/justtcaseadmin', label: 'Dashboard', icon: Home },
  {
    label: 'Products',
    icon: Package,
    subItems: [
      { href: '/justtcaseadmin/products', label: 'All Products' },
      {
        label: 'Protection',
        icon: Shield,
        subItems: [
          { href: '/justtcaseadmin/products/cases', label: 'Cases' },
          { href: '/justtcaseadmin/products/tempered-glasses', label: 'Tempered glasses' },
          { href: '/justtcaseadmin/products/camera-lens', label: 'Camera lens' },
          { href: '/justtcaseadmin/products/straps', label: 'Straps' },
          { href: '/justtcaseadmin/products/pop-sockets', label: 'Pop sockets' },
        ]
      },
      {
        label: 'Sound',
        icon: Headphones,
        subItems: [
          { href: '/justtcaseadmin/products/tws', label: 'TWS' },
          { href: '/justtcaseadmin/products/neckbands', label: 'Neckbands' },
          { href: '/justtcaseadmin/products/mini-speakers', label: 'Mini speakers' },
          { href: '/justtcaseadmin/products/speakers', label: 'Speakers' },
          { href: '/justtcaseadmin/products/sound-bars', label: 'Sound bars' },
        ]
      },
      { href: '/justtcaseadmin/products/gadgets', label: 'Other Gadgets', icon: HardDrive },
    ],
  },
  { href: '/justtcaseadmin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/justtcaseadmin/users', label: 'Customers', icon: Users },
  { href: '/justtcaseadmin/rto', label: 'RTO', icon: ArrowLeftRight },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/justtcaseadmin/login');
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
                <Link
                    href="/justtcaseadmin"
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary", pathname === '/justtcaseadmin' ? 'text-primary bg-muted' : 'text-muted-foreground')}
                  >
                    <Home className="h-4 w-4" />
                    Dashboard
                </Link>
                <Accordion type="multiple" className="w-full" defaultValue={['products', 'protection', 'sound']}>
                  <AccordionItem value="products" className="border-b-0">
                    <AccordionTrigger className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:no-underline [&[data-state=open]]:text-primary">
                        <Package className="h-4 w-4" />
                        <span>Products</span>
                    </AccordionTrigger>
                    <AccordionContent className="pl-8 flex flex-col gap-1">
                      <Link href="/justtcaseadmin/products" className={cn("rounded-lg px-3 py-2 transition-all hover:text-primary", pathname === '/justtcaseadmin/products' ? 'text-primary' : 'text-muted-foreground')}>All Products</Link>
                      <Accordion type="multiple" defaultValue={['protection', 'sound']}>
                        <AccordionItem value="protection" className="border-b-0">
                          <AccordionTrigger className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:no-underline [&[data-state=open]]:text-primary text-xs">
                              <Shield className="h-4 w-4" />
                              <span>Protection</span>
                          </AccordionTrigger>
                          <AccordionContent className="pl-6 flex flex-col gap-1 mt-1">
                              <Link href="/justtcaseadmin/products/cases" className={cn(pathname === '/justtcaseadmin/products/cases' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Cases</Link>
                              <Link href="/justtcaseadmin/products/tempered-glasses" className={cn(pathname === '/justtcaseadmin/products/tempered-glasses' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Tempered Glasses</Link>
                              <Link href="/justtcaseadmin/products/camera-lens" className={cn(pathname === '/justtcaseadmin/products/camera-lens' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Camera Lens</Link>
                              <Link href="/justtcaseadmin/products/straps" className={cn(pathname === '/justtcaseadmin/products/straps' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Straps</Link>
                              <Link href="/justtcaseadmin/products/pop-sockets" className={cn(pathname === '/justtcaseadmin/products/pop-sockets' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Pop Sockets</Link>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="sound" className="border-b-0">
                          <AccordionTrigger className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:no-underline [&[data-state=open]]:text-primary text-xs">
                              <Headphones className="h-4 w-4" />
                              <span>Sound</span>
                          </AccordionTrigger>
                          <AccordionContent className="pl-6 flex flex-col gap-1 mt-1">
                              <Link href="/justtcaseadmin/products/tws" className={cn(pathname === '/justtcaseadmin/products/tws' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>TWS</Link>
                              <Link href="/justtcaseadmin/products/neckbands" className={cn(pathname === '/justtcaseadmin/products/neckbands' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Neckbands</Link>
                              <Link href="/justtcaseadmin/products/mini-speakers" className={cn(pathname === '/justtcaseadmin/products/mini-speakers' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Mini Speakers</Link>
                              <Link href="/justtcaseadmin/products/speakers" className={cn(pathname === '/justtcaseadmin/products/speakers' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Speakers</Link>
                              <Link href="/justtcaseadmin/products/sound-bars" className={cn(pathname === '/justtcaseadmin/products/sound-bars' ? 'text-primary' : 'text-muted-foreground', "hover:text-primary text-xs")}>Sound Bars</Link>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                      <Link href="/justtcaseadmin/products/gadgets" className={cn("flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary", pathname === '/justtcaseadmin/products/gadgets' ? 'text-primary' : 'text-muted-foreground')}>
                          <HardDrive className="h-4 w-4" />
                          <span className="text-sm">Other Gadgets</span>
                      </Link>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
                 <Link
                    href="/justtcaseadmin/orders"
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary", pathname.startsWith('/justtcaseadmin/orders') ? 'text-primary bg-muted' : 'text-muted-foreground')}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Orders
                </Link>
                 <Link
                    href="/justtcaseadmin/users"
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary", pathname.startsWith('/justtcaseadmin/users') ? 'text-primary bg-muted' : 'text-muted-foreground')}
                  >
                    <Users className="h-4 w-4" />
                    Customers
                </Link>
                 <Link
                    href="/justtcaseadmin/rto"
                    className={cn("flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary", pathname.startsWith('/justtcaseadmin/rto') ? 'text-primary bg-muted' : 'text-muted-foreground')}
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                    RTO
                </Link>
              </nav>
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <div className="w-full flex-1">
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
  
  return (
     <div className="flex justify-center items-center h-screen">
        <Skeleton className="w-full max-w-4xl h-96" />
      </div>
  )
}
