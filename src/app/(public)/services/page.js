'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Clock, CheckCircle2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '@/lib/apiClient';

const CATEGORIES = [
  'All',
  'Digital Payment Solutions',
  'Bill Payments & Recharges',
  'Merchant Onboarding',
  'Banking & Financial Assistance',
  'Government & Documentation Services',
  'Business Digital Solutions',
  'Job & Career Opportunities',
];

function ServicesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get('category') || 'All';

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [inquiryService, setInquiryService] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    const catFromUrl = searchParams.get('category');
    if (catFromUrl && CATEGORIES.includes(catFromUrl)) {
      setSelectedCategory(catFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (selectedCategory !== 'All') params.category = selectedCategory;
    if (searchTerm.trim()) params.search = searchTerm.trim();

    api
      .get('/services', { params })
      .then((res) => setServices(res.data.services || []))
      .catch(() => setServices([]))
      .finally(() => setLoading(false));
  }, [selectedCategory, searchTerm]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      router.replace('/services');
    } else {
      router.replace(`/services?category=${encodeURIComponent(category)}`);
    }
  };

  const openInquiry = (service) => {
    setSubmitStatus(null);
    setInquiryService(service);
    reset({
      subject: `Service Request: ${service.title}`,
      serviceCategory: service.category,
    });
  };

  const onSubmitInquiry = async (data) => {
    try {
      setSubmitStatus(null);
      const res = await api.post('/inquiries', {
        ...data,
        serviceCategory: inquiryService?.category || 'General Inquiry',
        source: 'Service Page',
      });
      setSubmitStatus({
        type: 'success',
        message: `Request submitted (Reference: ${res.data.referenceId}). Our team will contact you shortly.`,
      });
      reset();
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err.response?.data?.message || 'Unable to submit request. Please try again.',
      });
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-[75vh]">
      <section className="bg-white border-b border-[#E1E5EA] py-8">
        <div className="section-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-1">
            Service Directory
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A]">
            Digital, Payment &amp; Business Services
          </h1>
          <p className="text-sm text-[#6B7280] mt-1.5 max-w-2xl">
            Browse our full catalogue of merchant payment, utility, banking, documentation, and
            business digitalization services.
          </p>

          <div className="mt-5 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search services by keyword..."
                className="input-field pl-9"
              />
            </div>
            <Link href="/merchant-solutions#onboard" className="btn-primary shrink-0">
              Register as a Merchant
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#1769AA] text-white border-[#1769AA]'
                    : 'bg-white text-[#252B33] border-[#E1E5EA] hover:bg-[#F5F7FA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container py-8">
        {loading ? (
          <div className="bg-white border border-[#E1E5EA] rounded p-8 text-sm text-[#6B7280]">
            Loading services...
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white border border-[#E1E5EA] rounded p-8 text-sm text-[#6B7280]">
            No services matched your filter. Try selecting &ldquo;All&rdquo; categories.
          </div>
        ) : (
          <div className="bg-white border border-[#E1E5EA] rounded divide-y divide-[#E1E5EA]">
            {services.map((service) => (
              <div key={service._id} className="p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#1769AA]">
                        {service.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                        <Clock className="w-3.5 h-3.5" />
                        TAT: {service.turnaroundTime}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#172B3A]">{service.title}</h2>
                    <p className="text-sm text-[#252B33] mt-1 leading-relaxed">
                      {service.fullDescription || service.shortDescription}
                    </p>

                    {service.features?.length > 0 && (
                      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-[#6B7280]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#198754] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="lg:w-56 shrink-0 flex flex-col gap-2 lg:items-end border-t lg:border-t-0 pt-3 lg:pt-0 border-[#E1E5EA]">
                    <div className="text-xs text-[#6B7280] lg:text-right">
                      <span className="block font-medium text-[#172B3A]">Fee Structure</span>
                      <span>{service.feeNote}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openInquiry(service)}
                      className="btn-primary w-full lg:w-auto"
                    >
                      Request Service
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {inquiryService && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E1E5EA] rounded max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#E1E5EA]">
              <div>
                <h3 className="text-base font-bold text-[#172B3A]">Request Service Assistance</h3>
                <p className="text-xs text-[#6B7280] mt-0.5">{inquiryService.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setInquiryService(null)}
                className="p-1 rounded hover:bg-[#F5F7FA] text-[#6B7280]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitStatus && (
              <div
                className={`mt-4 p-3 rounded border text-xs ${
                  submitStatus.type === 'success'
                    ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmitInquiry)} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">Full Name *</label>
                <input
                  type="text"
                  {...register('name', { required: 'Name is required' })}
                  className="input-field"
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="text-xs text-[#DC3545] mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', { required: 'Valid email is required' })}
                    className="input-field"
                    placeholder="name@company.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[0-9+\-\s]{10,15}$/,
                        message: 'Enter a valid 10-digit phone number',
                      },
                    })}
                    className="input-field"
                    placeholder="98XXXXXXXX"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Business / Shop Name (Optional)
                </label>
                <input
                  type="text"
                  {...register('companyName')}
                  className="input-field"
                  placeholder="Your business name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">Subject *</label>
                <input
                  type="text"
                  {...register('subject', { required: 'Subject is required' })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Requirement Details *
                </label>
                <textarea
                  rows={3}
                  {...register('message', { required: 'Please describe your requirement' })}
                  className="input-field"
                  placeholder="Share your location, business type, or questions..."
                />
                {errors.message && (
                  <p className="text-xs text-[#DC3545] mt-1">{errors.message.message}</p>
                )}
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setInquiryService(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="section-container py-12 text-sm text-[#6B7280]">Loading services...</div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
