'use client';

import Link from 'next/link';
import { Home, Info, Mail, Menu, Shield, Volume2, Cpu, ChevronDown } from 'lucide-react';
import CartIcon from '@/components/cart/cart-icon';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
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

const protectionLinks = [
    { href: '/products', label: 'Cases' },
    { href: '/products', label: 'Tempered glasses' },
    { href: '/products', label: 'Straps' },
    { href: '/products', label: 'Pop sockets' },
];

const soundLinks = [
    { href: '/products', label: 'TWS' },
    { href: '/products', label: 'Neckbands' },
    { href: '/products', label: 'Mini speakers' },
    { href: '/products', label: 'Speakers' },
    { href: '/products', label: 'Sound bars' },
];

const Header = () => {
  return (
    <header className="sticky top-4 z-50 w-full px-4">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center rounded-full bg-card px-4 shadow-lg border md:px-6">
        {/* Left: Logo */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="flex items-center">
            <Logo />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="text-foreground/70 transition-colors hover:text-foreground">
            Home
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-foreground/70 transition-colors hover:text-foreground focus:outline-none">
              <Shield className="h-4 w-4" /> Protection <ChevronDown className="h-4 w-4" />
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
              <Volume2 className="h-4 w-4" /> Sound <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {soundLinks.map(link => (
                <DropdownMenuItem key={link.label} asChild>
                  <Link href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/products" className="flex items-center gap-1 text-foreground/70 transition-colors hover:text-foreground">
            <Cpu className="h-4 w-4" /> Other gadgets
          </Link>

          <Link href="/about" className="text-foreground/70 transition-colors hover:text-foreground">
            About
          </Link>

          <Link href="/contact" className="text-foreground/70 transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        {/* Right: Icons and Mobile Menu */}
        <div className="flex-1 flex items-center justify-end space-x-1 sm:space-x-2">
          <SearchBar />
          <CartIcon />
          <UserNav />
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <nav className="grid gap-2 text-lg font-medium mt-8">
                  <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                    <Logo />
                  </Link>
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
                    <Link href="/products" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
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
      </div>
    </header>
  );
};

export default Header;
