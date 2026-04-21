import Link from "next/link";
import { Package } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { name: "Facebook", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "Twitter", href: "#" },
  ];

  const footerLinks = [
    { title: 'Shop', links: [{ name: 'All Products', href: '/products' }, { name: 'Phone Cases', href: '/products' }, { name: 'Accessories', href: '/products' }] },
    { title: 'Company', links: [{ name: 'About Us', href: '#' }, { name: 'Careers', href: '#' }, { name: 'Contact', href: '#' }] },
    { title: 'Support', links: [{ name: 'FAQ', href: '#' }, { name: 'Shipping', href: '#' }, { name: 'Returns', href: '#' }] },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
             <Link href="/" className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-accent" />
              <span className="font-headline text-2xl font-bold">JustCase</span>
            </Link>
            <p className="mt-4 text-muted-foreground text-sm">Style Meets Protection.</p>
          </div>
          {footerLinks.map(section => (
            <div key={section.title}>
              <h3 className="font-headline font-semibold text-foreground">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.links.map(link => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} JustCase. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            {socialLinks.map(social => (
                <Link key={social.name} href={social.href} className="hover:text-foreground">
                {social.name}
                </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
