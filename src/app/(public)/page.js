'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CreditCard,
  Receipt,
  Store,
  Landmark,
  FileText,
  BriefcaseBusiness,
  Users,
  Check,
  ArrowRight,
  MapPin,
  Clock,
} from 'lucide-react';
import api from '@/lib/apiClient';
import { useSite } from '@/context/SiteContext';

const serviceCategories = [
  {
    title: 'Digital Payment Solutions',
    description: 'UPI QR codes, payment soundboxes, and POS terminals with direct bank settlement.',
    icon: CreditCard,
  },
  {
    title: 'Bill Payments & Recharges',
    description: 'BBPS utility bill payments for electricity, gas, water, FASTag, and mobile/DTH.',
    icon: Receipt,
  },
  {
    title: 'Merchant Onboarding',
    description: 'End-to-end KYC verification, store registration, and payment acceptance setup.',
    icon: Store,
  },
  {
    title: 'Banking & Financial Assistance',
    description: 'AePS cash withdrawal, domestic money transfer, and business current account support.',
    icon: Landmark,
  },
  {
    title: 'Government & Documentation Services',
    description: 'Guided filing for PAN card, Udyam MSME registration, GST, and Shop Act licenses.',
    icon: FileText,
  },
  {
    title: 'Business Digital Solutions',
    description: 'Digital billing software, customer khata ledger, and verified local listings.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Job & Career Opportunities',
    description: 'Verified field executive, merchant onboarding, and operations openings across regions.',
    icon: Users,
  },
];

const whyChooseUsItems = [
  {
    title: 'Multiple services under one platform',
    detail: 'Access payments, bill desks, business registrations, and banking support from a single desk.',
  },
  {
    title: 'Merchant onboarding assistance',
    detail: 'Guided verification and hardware activation so retail stores go live without delays.',
  },
  {
    title: 'Easy access to digital services',
    detail: 'Simple workflows and assisted support for individuals, shopkeepers, and MSMEs.',
  },
  {
    title: 'Dedicated customer support',
    detail: 'Responsive resolution desk for settlement queries, device swaps, and documentation.',
  },
  {
    title: 'Career opportunity updates',
    detail: 'Regularly updated openings for field sales, KYC compliance, and technical support roles.',
  },
  {
    title: 'Local business support',
    detail: 'Practical tools and in-person assistance tailored for neighbourhood retailers and enterprises.',
  },
];

export default function HomePage() {
  const { stats } = useSite();
  const [latestJobs, setLatestJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);

  useEffect(() => {
    api
      .get('/jobs?limit=4')
      .then((res) => setLatestJobs(res.data.jobs || []))
      .catch(() => setLatestJobs([]))
      .finally(() => setJobsLoading(false));
  }, []);

  const statItems = [
    { label: 'Total Merchants Onboarded', value: stats.merchantsOnboarded },
    { label: 'Total Customers Served', value: stats.customersServed },
    { label: 'Available Services', value: stats.availableServices },
    { label: 'Active Job Listings', value: stats.activeJobListings },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-[#E1E5EA]">
        <div className="section-container py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-2">
                Digital Payments &amp; Business Services Agency
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172B3A] leading-tight tracking-tight mb-4">
                Your One-Stop Destination for Digital &amp; Business Services
              </h1>
              <p className="text-base text-[#252B33] leading-relaxed mb-6">
                From digital payments and merchant onboarding to bill payments, business solutions
                and career opportunities, we help individuals and businesses access essential digital
                services.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/services" className="btn-primary">
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/careers" className="btn-secondary">
                  Explore Careers
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#E1E5EA] rounded overflow-hidden bg-[#F5F7FA]">
                <img
                  src="/images/hero-payment-centre.jpg"
                  alt="Digital payment service centre and retail merchant setup"
                  className="w-full h-64 sm:h-80 object-cover block"
                />
                <div className="px-4 py-2.5 bg-[#F5F7FA] border-t border-[#E1E5EA] flex items-center justify-between text-xs text-[#6B7280]">
                  <span>Assisted Merchant Onboarding &amp; Payment Setup</span>
                  <span className="font-medium text-[#172B3A]">UPI QR &bull; POS &bull; BBPS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Statistics Bar */}
      <section className="bg-[#172B3A] text-white border-b border-[#E1E5EA]">
        <div className="section-container py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {statItems.map((item) => (
              <div key={item.label} className="border-l-2 border-[#1769AA] pl-4">
                <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  {Number(item.value || 0).toLocaleString('en-IN')}
                </div>
                <div className="text-xs sm:text-sm text-[#CBD5E1] mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-[#F5F7FA] border-b border-[#E1E5EA] py-12">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B3A]">Services Overview</h2>
              <p className="text-sm text-[#6B7280] mt-1">
                Structured digital payment, financial, documentation, and business support services.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-[#1769AA] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              View full service directory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white border border-[#E1E5EA] rounded divide-y divide-[#E1E5EA]">
            {serviceCategories.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F5F7FA] transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-10 h-10 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#1769AA] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
                          0{index + 1}
                        </span>
                        <h3 className="text-base font-semibold text-[#172B3A]">{cat.title}</h3>
                      </div>
                      <p className="text-sm text-[#6B7280] mt-0.5">{cat.description}</p>
                    </div>
                  </div>
                  <Link
                    href={
                      cat.title === 'Job & Career Opportunities'
                        ? '/careers'
                        : `/services?category=${encodeURIComponent(cat.title)}`
                    }
                    className="text-sm font-medium text-[#1769AA] hover:text-[#125488] inline-flex items-center gap-1 shrink-0"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white border-b border-[#E1E5EA] py-12">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B3A] mb-2">Why Choose Us?</h2>
              <p className="text-sm text-[#6B7280] leading-relaxed mb-4">
                We operate as an accountable service partner for retail merchants, small enterprises,
                and job seekers across India.
              </p>
              <Link href="/about" className="btn-secondary">
                Learn About Our Operations
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseUsItems.map((item) => (
                <div
                  key={item.title}
                  className="p-4 border border-[#E1E5EA] rounded bg-[#F5F7FA] flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-sm bg-[#1769AA] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#172B3A]">{item.title}</h3>
                    <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="bg-[#F5F7FA] border-b border-[#E1E5EA] py-12">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B3A]">Latest Jobs</h2>
              <p className="text-sm text-[#6B7280] mt-1">
                Current active openings published by our recruitment team.
              </p>
            </div>
            <Link
              href="/careers"
              className="text-sm font-medium text-[#1769AA] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Browse all openings
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white border border-[#E1E5EA] rounded overflow-hidden">
            {jobsLoading ? (
              <div className="p-6 text-sm text-[#6B7280]">Loading published job vacancies...</div>
            ) : latestJobs.length === 0 ? (
              <div className="p-6 text-sm text-[#6B7280]">
                No open vacancies are published right now. Check back soon or send your inquiry via
                Contact Us.
              </div>
            ) : (
              <div className="divide-y divide-[#E1E5EA]">
                {latestJobs.map((job) => (
                  <div
                    key={job._id}
                    className="p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F5F7FA] transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-[#172B3A]">{job.title}</h3>
                        <span className="text-xs px-2 py-0.5 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#252B33] font-medium">
                          {job.employmentType}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-1.5 text-xs text-[#6B7280]">
                        <span>{job.department}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          Exp: {job.experience}
                        </span>
                        <span className="font-medium text-[#172B3A]">{job.salaryRange}</span>
                      </div>
                    </div>
                    <Link href={`/careers?job=${job._id}`} className="btn-secondary shrink-0">
                      Apply Now
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Merchant CTA */}
      <section className="bg-white py-12">
        <div className="section-container">
          <div className="border border-[#E1E5EA] bg-[#F5F7FA] rounded p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-1">
                Merchant Partner Program
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172B3A]">
                Grow Your Business with Digital Payment Solutions
              </h2>
              <p className="text-sm text-[#6B7280] mt-1.5">
                Onboard your retail store, pharmacy, restaurant, or enterprise for UPI QR,
                Soundbox, POS terminals, and business documentation support.
              </p>
            </div>
            <Link href="/merchant-solutions#onboard" className="btn-primary shrink-0">
              Register Your Business
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
