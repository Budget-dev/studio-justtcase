import Link from "next/link";
import { Twitter, Instagram, Facebook } from "lucide-react";
import { Button } from "../ui/button";

const Footer = () => {
  const socialLinks = [
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "Facebook", href: "#", icon: Facebook },
  ];

  const footerLinks = [
    { title: 'Shop', links: [
        { name: 'All Products', href: '/products' }, 
        { name: 'Electronics', href: '/products' }, 
        { name: 'Apparel', href: '/products' }, 
        { name: 'Accessories', href: '/products' }] 
    },
    { title: 'Company', links: [
        { name: 'About Us', href: '/about' }, 
        { name: 'Careers', href: '/careers' }, 
        { name: 'Press', href: '/press' }] 
    },
    { title: 'Support', links: [
        { name: 'Contact', href: '/contact' }, 
        { name: 'FAQ', href: '/faq' }, 
        { name: 'Shipping & Returns', href: '/shipping-returns' }] 
    },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="md:col-span-2 lg:col-span-2">
             <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-lg tracking-wider">Justtcase</span>
            </Link>
            <p className="mt-4 text-muted-foreground text-sm max-w-xs">Modern luxury minimal e-commerce.</p>
            <div className="flex items-center space-x-4 mt-4">
                {socialLinks.map(social => (
                    <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-foreground">
                        <social.icon className="h-5 w-5" />
                        <span className="sr-only">{social.name}</span>
                    </Link>
                ))}
            </div>
          </div>
          <div className="col-span-1 grid grid-cols-1 sm:grid-cols-3 gap-8 md:col-span-2 lg:col-span-3 lg:grid-cols-3">
            {footerLinks.map(section => (
                <div key={section.title}>
                <h3 className="font-semibold text-foreground">{section.title}</h3>
                <ul className="mt-4 space-y-3">
                    {section.links.map(link => (
                    <li key={link.name}>
                        <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                        {link.name}
                        </Link>
                    </li>
                    ))}
                    {section.title === 'Company' && (
                        <li className="mt-3">
                           <Button asChild variant="secondary" size="sm">
                                <Link href="/justtcaseadmin">Admin</Link>
                            </Button>
                        </li>
                    )}
                </ul>
                </div>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="font-bold text-2xl">N</span>
            <p>&copy; {new Date().getFullYear()} Justtcase Commerce. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
