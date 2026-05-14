'use client';

import Link from 'next/link';
import { Home, Info, Mail, Menu, Shield, Volume2, Cpu, ChevronDown, TicketPercent, HardDrive, Headphones, User as UserIcon, ShoppingBag, Search as SearchIcon } from 'lucide-react';
import CartIcon from '@/components/cart/cart-icon';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { UserNav } from '@/components/auth/user-nav';
import { SearchBar } from '../search/search-bar';
import { Logo } from '../logo';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { Separator } from '@/components/ui/separator';

const protectionLinks = [
    { href: '/products/view/protection', label: 'All Protection' },
    { href: '/products/view/cases', label: 'Cases' },
    { href: '/products/view/tempered-glasses', label: 'Tempered Glasses' },
    { href: '/products/view/camera-lens', label: 'Camera Lens'},
    { href: '/products/view/straps', label: 'Straps' },
    { href: '/products/view/pop-sockets', label: 'Pop Sockets' },
];

const soundLinks = [
    { href: '/products/view/sound', label: 'All Sound' },
    { href: '/products/view/tws', label: 'TWS' },
    { href: '/products/view/neckbands', label: 'Neckbands' },
    { href: '/products/view/mini-speakers', label: 'Mini Speakers' },
    { href: '/products/view/speakers', label: 'Speakers' },
    { href: '/products/view/sound-bars', label: 'Sound Bars' },
];

const stickyNavLinks = [
    { href: '/products/view/protection', label: 'Protection', icon: Shield },
    { href: '/products/view/sound', label: 'Sound', icon: Headphones },
    { href: '/products/view/gadgets', label: 'Gadgets', icon: HardDrive },
    { href: '/products', label: 'Deals', icon: TicketPercent },
];


const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isHomePage = pathname === '/';
  const { user } = useUser();

  // Navigation tracking for "Continue Shopping"
  useEffect(() => {
    const isCartOrCheckout = pathname === '/cart' || pathname.startsWith('/checkout');
    if (!isCartOrCheckout) {
      const fullUrl = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
      sessionStorage.setItem('lastNonCartUrl', fullUrl);
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!isHomePage) {
      setIsSticky(false);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 400) { // Approx height of banner section
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHomePage]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className={cn("container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8 transition-all duration-300", isSticky && isHomePage ? 'justify-between' : '')}>
        
        {/* Sticky Header for Homepage */}
        {isSticky && isHomePage ? (
          <>
            <div className="flex items-center gap-6">
               <Link href="/" className="flex items-center">
                 <Logo />
               </Link>
               <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                  {stickyNavLinks.map(link => (
                     <Link key={link.label} href={link.href} className="flex items-center gap-2 text-foreground/80 transition-colors hover:text-foreground font-semibold">
                       {link.label}
                     </Link>
                  ))}
               </nav>
            </div>
            <div className="flex items-center justify-end space-x-1 sm:space-x-2">
              <SearchBar />
              <CartIcon />
              <UserNav />
              {/* Mobile Menu for sticky state */}
              <div className="md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle Menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-full">
                    <SheetHeader>
                      <SheetTitle>
                        <SheetClose asChild>
                          <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                            <Logo forceShowName={true} />
                          </Link>
                        </SheetClose>
                      </SheetTitle>
                    </SheetHeader>
                     <nav className="grid gap-2 text-lg font-medium mt-8">
                        {user ? (
                           <>
                             <SheetClose asChild>
                                <Link href="/account" className="flex items-center gap-4 px-2.5 text-foreground font-bold">
                                   <UserIcon className="h-5 w-5" /> Account
                                </Link>
                             </SheetClose>
                             <SheetClose asChild>
                                <Link href="/account/orders" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                                   <ShoppingBag className="h-5 w-5" /> My Orders
                                </Link>
                             </SheetClose>
                             <SheetClose asChild>
                                <Link href="/track-order" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground mb-4">
                                   <SearchIcon className="h-5 w-5" /> Track Order
                                </Link>
                             </SheetClose>
                           </>
                        ) : (
                           <SheetClose asChild>
                              <Link href="/login" className="flex items-center gap-4 px-2.5 text-accent font-bold mb-4">
                                 <UserIcon className="h-5 w-5" /> Login / Sign Up
                              </Link>
                           </SheetClose>
                        )}
                        <Separator className="mb-4" />
                        {stickyNavLinks.map(link => (
                           <SheetClose key={link.label} asChild>
                              <Link href={link.href} className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                                 <link.icon className="h-5 w-5" /> {link.label}
                              </Link>
                           </SheetClose>
                        ))}
                     </nav>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </>
        ) : (
          /* Default Header for all pages */
          <>
            <div className="flex-1 flex justify-start">
              <Link href="/" className="flex items-center">
                <Logo />
              </Link>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
              <Link href="/" className="text-foreground/70 transition-colors hover:text-foreground">
                Home
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-foreground/70 transition-colors hover:text-foreground focus:outline-none">
                  Protection <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {protectionLinks.map(link => (
                    <DropdownMenuItem key={link.label} asChild>
                      <Link href={link.href}>{link.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-foreground/70 transition-colors hover:text-foreground focus:outline-none">
                  Sound <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {soundLinks.map(link => (
                    <DropdownMenuItem key={link.label} asChild>
                      <Link href={link.href}>{link.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/products/view/gadgets" className="flex items-center gap-1 text-foreground/70 transition-colors hover:text-foreground">
                Other gadgets
              </Link>

              <Link href="/about" className="text-foreground/70 transition-colors hover:text-foreground">
                About
              </Link>

              <Link href="/contact" className="text-foreground/70 transition-colors hover:text-foreground">
                Contact
              </Link>
            </nav>

            <div className="flex-1 flex items-center justify-end space-x-1 sm:space-x-2">
              <SearchBar />
              <CartIcon />
              <UserNav />
              <div className="md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle Menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-full">
                    <SheetHeader>
                      <SheetTitle>
                        <SheetClose asChild>
                          <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                            <Logo forceShowName={true} />
                          </Link>
                        </SheetClose>
                      </SheetTitle>
                    </SheetHeader>
                    <nav className="grid gap-2 text-lg font-medium mt-8">
                      {user ? (
                         <>
                           <SheetClose asChild>
                              <Link href="/account" className="flex items-center gap-4 px-2.5 text-foreground font-bold">
                                 <UserIcon className="h-5 w-5" /> Account
                              </Link>
                           </SheetClose>
                           <SheetClose asChild>
                                <Link href="/account/orders" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                                   <ShoppingBag className="h-5 w-5" /> My Orders
                                </Link>
                             </SheetClose>
                             <SheetClose asChild>
                                <Link href="/track-order" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground mb-2">
                                   <SearchIcon className="h-5 w-5" /> Track Order
                                </Link>
                             </SheetClose>
                         </>
                      ) : (
                         <SheetClose asChild>
                            <Link href="/login" className="flex items-center gap-4 px-2.5 text-accent font-bold mb-2">
                               <UserIcon className="h-5 w-5" /> Login / Sign Up
                            </Link>
                         </SheetClose>
                      )}
                      <Separator className="mb-4" />

                      <SheetClose asChild>
                        <Link href="/" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                          <Home className="h-5 w-5" /> Home
                        </Link>
                      </SheetClose>

                      <Accordion type="single" collapsible className="w-full text-muted-foreground text-lg">
                          <AccordionItem value="protection" className="border-b-0">
                              <AccordionTrigger className="px-2.5 py-2 hover:no-underline hover:text-foreground [&[data-state=open]]:text-foreground">
                                  <div className="flex items-center gap-4">
                                      <Shield className="h-5 w-5" /> Protection
                                  </div>
                              </AccordionTrigger>
                              <AccordionContent className="pl-12 pt-2 pb-0">
                                  <nav className="grid gap-3">
                                      {protectionLinks.map(link => (
                                        <SheetClose key={link.label} asChild>
                                          <Link href={link.href} className="text-muted-foreground hover:text-foreground">{link.label}</Link>
                                        </SheetClose>
                                      ))}
                                  </nav>
                              </AccordionContent>
                          </AccordionItem>
                      </Accordion>

                      <Accordion type="single" collapsible className="w-full text-muted-foreground text-lg">
                          <AccordionItem value="sound" className="border-b-0">
                              <AccordionTrigger className="px-2.5 py-2 hover:no-underline hover:text-foreground [&[data-state=open]]:text-foreground">
                                  <div className="flex items-center gap-4">
                                      <Volume2 className="h-5 w-5" /> Sound
                                  </div>
                              </AccordionTrigger>
                              <AccordionContent className="pl-12 pt-2 pb-0">
                                  <nav className="grid gap-3">
                                      {soundLinks.map(link => (
                                        <SheetClose key={link.label} asChild>
                                          <Link href={link.href} className="text-muted-foreground hover:text-foreground">{link.label}</Link>
                                        </SheetClose>
                                      ))}
                                  </nav>
                              </AccordionContent>
                          </AccordionItem>
                      </Accordion>
                      
                      <SheetClose asChild>
                        <Link href="/products/view/gadgets" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                          <Cpu className="h-5 w-5" /> Other gadgets
                        </Link>
                      </SheetClose>

                      <SheetClose asChild>
                        <Link href="/about" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                          <Info className="h-5 w-5" /> About
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link href="/contact" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                          <Mail className="h-5 w-5" /> Contact
                        </Link>
                      </SheetClose>
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
