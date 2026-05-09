'use client';

import Link from "next/link";
import { Twitter, Instagram, Facebook } from "lucide-react";
import { Button } from "../ui/button";
import { Logo } from "../logo";

const sections = [
  { 
    title: 'Shop', 
    links: [
      { name: 'All Products', href: '/products' },
      { name: 'Protection', href: '/products/view/protection' },
      { name: 'Sound', href: '/products/view/sound' },
      { name: 'Gadgets', href: '/products/view/gadgets' },
    ] 
  },
  { 
    title: 'Support', 
    links: [
      { name: 'Contact Us', href: '/contact' }, 
      { name: 'Track Your Order', href: '/track-order' }, 
      { name: 'FAQs', href: '/faq' }, 
    ] 
  },
  { 
    title: 'Company', 
    links: [
      { name: 'About Us', href: '/about' }, 
      { name: 'Careers', href: '/careers' }, 
      { name: 'Press Room', href: '/press' },
    ]
  },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms & Conditions', href: '/terms-conditions' },
  { name: 'Shipping Policy', href: '/shipping-policy' },
  { name: 'Refund & Return', href: '/refund-return-policy' },
  { name: 'Cancellation', href: '/cancellation-policy' },
  { name: 'Warranty', href: '/warranty' },
];

const socialLinks = [
  { icon: <Instagram className="size-5" />, href: "#", label: "Instagram" },
  { icon: <Facebook className="size-5" />, href: "#", label: "Facebook" },
  { icon: <Twitter className="size-5" />, href: "#", label: "Twitter" },
];

const Footer = () => {
  return (
    <section className="bg-card border-t pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start lg:text-left">
          <div className="flex w-full flex-col justify-between gap-6 lg:items-start">
            {/* Logo */}
            <div className="flex items-center gap-2 lg:justify-start">
              <Link href="/">
                <Logo />
              </Link>
            </div>
            <p className="max-w-[70%] text-sm text-muted-foreground">
              Aesthetic Meets Armor. Premium accessories born in Hyderabad, designed for your everyday extraordinary tech.
            </p>
            <ul className="flex items-center space-x-6 text-muted-foreground">
              {socialLinks.map((social, idx) => (
                <li key={idx} className="font-medium hover:text-primary transition-colors">
                  <a href={social.href} aria-label={social.label}>
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2">
              <Button asChild variant="secondary" size="sm">
                <Link href="/justtcaseadmin">Admin Panel</Link>
              </Button>
            </div>
          </div>
          <div className="grid w-full gap-8 md:grid-cols-3 lg:gap-20">
            {sections.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold text-foreground uppercase tracking-wider text-xs">{section.title}</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      <Link href={link.href}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t pt-8 text-xs font-medium text-muted-foreground md:flex-row md:items-center md:text-left">
          <p className="order-2 lg:order-1">
            © {new Date().getFullYear()} Justtcase Commerce. All rights reserved.
          </p>
          <ul className="order-1 flex flex-wrap gap-4 md:order-2 md:flex-row">
            {legalLinks.map((link, idx) => (
              <li key={idx} className="hover:text-primary transition-colors">
                <Link href={link.href}> {link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Footer;
