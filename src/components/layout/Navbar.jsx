'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Building2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Merchant Solutions', href: '/merchant-solutions' },
  { label: 'Careers', href: '/careers' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { company } = useSite();

  return (
    <header className="bg-white border-b border-[#E1E5EA] sticky top-0 z-40">
      <div className="bg-[#172B3A] text-white text-xs py-1.5 hidden sm:block">
        <div className="section-container flex items-center justify-between">
          <span>{company.tagline}</span>
          <div className="flex items-center gap-4 text-[#E1E5EA]">
            <span>Support: {company.contactPhone}</span>
            <span>{company.contactEmail}</span>
          </div>
        </div>
      </div>

      <div className="section-container h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 bg-[#1769AA] text-white rounded flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold text-[#172B3A] tracking-tight">
              {company.companyName}
            </span>
            <span className="block text-[11px] text-[#6B7280] font-medium">
              Digital &amp; Merchant Services
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                  isActive
                    ? 'text-[#1769AA] bg-[#F5F7FA]'
                    : 'text-[#252B33] hover:text-[#1769AA] hover:bg-[#F5F7FA]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link href="/careers" className="btn-secondary py-2 px-3.5 text-sm">
            Apply for Jobs
          </Link>
          <Link href="/merchant-solutions#onboard" className="btn-primary py-2 px-3.5 text-sm">
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded border border-[#E1E5EA] text-[#172B3A] hover:bg-[#F5F7FA]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E1E5EA] bg-white">
          <nav className="section-container py-3 flex flex-col gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2 text-sm font-medium rounded ${
                    isActive
                      ? 'text-[#1769AA] bg-[#F5F7FA]'
                      : 'text-[#252B33] hover:bg-[#F5F7FA]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E1E5EA] flex flex-col sm:flex-row gap-2">
              <Link
                href="/careers"
                onClick={() => setMobileOpen(false)}
                className="btn-secondary w-full justify-center"
              >
                Apply for Jobs
              </Link>
              <Link
                href="/merchant-solutions#onboard"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full justify-center"
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
