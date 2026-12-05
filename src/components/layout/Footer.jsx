'use client';

import Link from 'next/link';
import { Building2, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function Footer() {
  const { company } = useSite();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#172B3A] text-white border-t border-[#E1E5EA]">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-[#1769AA] text-white rounded flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="font-bold text-base tracking-tight">{company.companyName}</span>
            </div>
            <p className="text-sm text-[#CBD5E1] leading-relaxed mb-4">
              {company.tagline}. Delivering structured digital payments, merchant onboarding,
              documentation, and employment services across India.
            </p>
            <Link
              href="/admin/login"
              className="text-xs text-[#94A3B8] hover:text-white underline underline-offset-2"
            >
              Administrator Portal
            </Link>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#E1E5EA] mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/merchant-solutions" className="hover:text-white">
                  Merchant Solutions
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white">
                  Careers &amp; Openings
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#E1E5EA] mb-3">
              Core Services
            </h3>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              <li>
                <Link href="/services?category=Digital+Payment+Solutions" className="hover:text-white">
                  Digital Payment Solutions
                </Link>
              </li>
              <li>
                <Link href="/services?category=Bill+Payments+%26+Recharges" className="hover:text-white">
                  Bill Payments &amp; Recharges
                </Link>
              </li>
              <li>
                <Link href="/services?category=Merchant+Onboarding" className="hover:text-white">
                  Merchant Onboarding
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=Banking+%26+Financial+Assistance"
                  className="hover:text-white"
                >
                  Banking &amp; Financial Assistance
                </Link>
              </li>
              <li>
                <Link
                  href="/services?category=Government+%26+Documentation+Services"
                  className="hover:text-white"
                >
                  Government &amp; Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#E1E5EA] mb-3">
              Contact Details
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#60A5FA] shrink-0" />
                <span>{company.officeAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>{company.contactPhone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>{company.contactEmail}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>{company.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2A4154] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <span>
            &copy; {currentYear} {company.companyName}. All rights reserved.
          </span>
          <span>Digital Payment Services &bull; Merchant Onboarding &bull; Business Solutions</span>
        </div>
      </div>
    </footer>
  );
}
