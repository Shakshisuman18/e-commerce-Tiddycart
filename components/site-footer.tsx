'use client';

import Link from 'next/link';

export function SiteFooter() {
  const footerSections = [
    {
      title: 'Shop',
      links: [
        { name: 'All Products', href: '/products' },
        { name: 'Categories', href: '/products' },
        { name: 'New Arrivals', href: '/products?sort=newest' },
        { name: 'Best Sellers', href: '/products?sort=popular' },
        { name: 'Sale', href: '/products?sort=discount' }
      ]
    },
    {
      title: 'Customer Service',
      links: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'Shipping Info', href: '/shipping' },
        { name: 'Returns', href: '/returns' },
        { name: 'Size Guide', href: '/size-guide' },
        { name: 'FAQ', href: '/faq' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
        { name: 'Blog', href: '/blog' },
        { name: 'Sustainability', href: '/sustainability' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'Accessibility', href: '/accessibility' }
      ]
    }
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container py-12">
        <div className="grid gap-8 lg:grid-cols-6">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-brand-600">TiddyCart</span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Your one-stop destination for premium products. Discover amazing deals,
              fast delivery, and exceptional customer service.
            </p>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 hover:text-brand-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-slate-200">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-3 text-sm text-slate-600">
              <span>📧 support@tiddycart.com</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-slate-600">
              <span>📞 +91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-slate-600">
              <span>📍 Mumbai, India</span>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-600">
            © 2024 TiddyCart. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm text-slate-600">
            <span>Secure payments powered by Stripe</span>
          </div>
        </div>
      </div>
    </footer>
  );
}