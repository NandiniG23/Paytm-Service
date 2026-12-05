'use client';

import Link from 'next/link';
import { ShieldCheck, Target, Users, Building2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function AboutPage() {
  const { company, stats } = useSite();

  return (
    <div className="bg-white">
      <section className="bg-[#F5F7FA] border-b border-[#E1E5EA] py-10">
        <div className="section-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-1">
            About Us
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A]">{company.companyName}</h1>
          <p className="text-sm sm:text-base text-[#252B33] mt-2 max-w-3xl leading-relaxed">
            We are an Indian digital services and merchant onboarding agency connecting local
            businesses, individuals, and job seekers with reliable payment infrastructure, financial
            facilitation, and compliance support.
          </p>
        </div>
      </section>

      <section className="section-container py-10 border-b border-[#E1E5EA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-bold text-[#172B3A]">Our Operational Mandate</h2>
            <p className="text-sm text-[#252B33] leading-relaxed">
              Small and medium merchants across Tier-1, Tier-2, and Tier-3 towns frequently face
              hurdles when adopting digital payment devices, completing KYC documentation, or
              managing utility and banking services. Our team bridges that gap with structured
              in-person and remote support.
            </p>
            <p className="text-sm text-[#252B33] leading-relaxed">
              Beyond merchant digitization, we operate dedicated desks for BBPS bill payments,
              Udyam MSME and GST filings, and regional recruitment for field sales and fintech
              operations teams.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F5F7FA] border border-[#E1E5EA] rounded p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#172B3A] mb-4">
              Live Platform Footprint
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-[#E1E5EA] rounded p-3">
                <div className="text-xl font-bold text-[#1769AA]">
                  {Number(stats.merchantsOnboarded || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-[#6B7280] mt-0.5">Merchants Onboarded</div>
              </div>
              <div className="bg-white border border-[#E1E5EA] rounded p-3">
                <div className="text-xl font-bold text-[#1769AA]">
                  {Number(stats.customersServed || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-[#6B7280] mt-0.5">Customers Served</div>
              </div>
              <div className="bg-white border border-[#E1E5EA] rounded p-3">
                <div className="text-xl font-bold text-[#1769AA]">
                  {Number(stats.availableServices || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-[#6B7280] mt-0.5">Active Services</div>
              </div>
              <div className="bg-white border border-[#E1E5EA] rounded p-3">
                <div className="text-xl font-bold text-[#1769AA]">
                  {Number(stats.activeJobListings || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-[#6B7280] mt-0.5">Open Job Roles</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 border border-[#E1E5EA] rounded bg-white">
            <ShieldCheck className="w-5 h-5 text-[#1769AA] mb-2" />
            <h3 className="text-sm font-semibold text-[#172B3A]">Compliance First</h3>
            <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
              Strict KYC verification and transparent fee disclosures across every service desk.
            </p>
          </div>
          <div className="p-5 border border-[#E1E5EA] rounded bg-white">
            <Target className="w-5 h-5 text-[#1769AA] mb-2" />
            <h3 className="text-sm font-semibold text-[#172B3A]">Fast Turnaround</h3>
            <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
              Standardized digital workflows for 24-72 hour merchant activation and documentation.
            </p>
          </div>
          <div className="p-5 border border-[#E1E5EA] rounded bg-white">
            <Building2 className="w-5 h-5 text-[#1769AA] mb-2" />
            <h3 className="text-sm font-semibold text-[#172B3A]">Local Presence</h3>
            <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
              On-ground field representatives supporting retail shops, clinics, and distributors.
            </p>
          </div>
          <div className="p-5 border border-[#E1E5EA] rounded bg-white">
            <Users className="w-5 h-5 text-[#1769AA] mb-2" />
            <h3 className="text-sm font-semibold text-[#172B3A]">Workforce Growth</h3>
            <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">
              Creating structured employment pathways in fintech operations and field sales.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E1E5EA] flex flex-wrap gap-3">
          <Link href="/merchant-solutions#onboard" className="btn-primary">
            Register Your Business
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
