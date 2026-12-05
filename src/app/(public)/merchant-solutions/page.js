'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { QrCode, Volume2, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import api from '@/lib/apiClient';

const merchantSolutions = [
  {
    icon: QrCode,
    title: 'All-in-One UPI QR Standee',
    detail: 'Accept payments from Paytm, Google Pay, PhonePe, BHIM, and all UPI apps with instant receipts.',
  },
  {
    icon: Volume2,
    title: 'Voice Payment Soundbox',
    detail: 'Real-time audio confirmation for every transaction so staff never need to check a phone screen.',
  },
  {
    icon: Smartphone,
    title: 'Android Smart POS Terminals',
    detail: 'Accept Debit Cards, Credit Cards, NFC Tap & Pay, and EMI payments with printed customer slips.',
  },
  {
    icon: ShieldCheck,
    title: 'Guided KYC & Settlement Setup',
    detail: 'Verified bank account linking, GST/PAN validation, and T+1 automated bank settlement.',
  },
];

const serviceOptions = [
  'UPI QR & Soundbox',
  'POS Card Machine',
  'Payment Gateway / Online Links',
  'BBPS Bill Desk Setup',
  'GST / MSME Registration',
];

export default function MerchantSolutionsPage() {
  const [selectedServices, setSelectedServices] = useState(['UPI QR & Soundbox']);
  const [kycFile, setKycFile] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      businessType: 'Retail / Kirana Store',
      monthlyTurnover: '₹1 Lakh - ₹5 Lakhs',
    },
  });

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const onSubmit = async (data) => {
    try {
      setSubmitResult(null);
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });
      formData.append(
        'servicesRequested',
        JSON.stringify(selectedServices.length ? selectedServices : ['UPI QR & Soundbox'])
      );
      if (kycFile) {
        formData.append('kycDocument', kycFile);
      }

      const res = await api.post('/merchants/apply', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSubmitResult({
        type: 'success',
        referenceId: res.data.referenceId,
        message:
          'Merchant onboarding application received. Our field verification desk will reach out within 24 hours.',
      });
      reset();
      setKycFile(null);
      setSelectedServices(['UPI QR & Soundbox']);
    } catch (err) {
      setSubmitResult({
        type: 'error',
        message: err.response?.data?.message || 'Submission failed. Please verify all fields.',
      });
    }
  };

  return (
    <div className="bg-[#F5F7FA]">
      <section className="bg-white border-b border-[#E1E5EA] py-8">
        <div className="section-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-1">
            Merchant Solutions
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A]">
            Merchant Payment Acceptance &amp; Onboarding
          </h1>
          <p className="text-sm text-[#6B7280] mt-1.5 max-w-2xl">
            Complete onboarding support for retail merchants, pharmacies, restaurants, and
            distributors across India.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {merchantSolutions.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-4 border border-[#E1E5EA] rounded bg-[#F5F7FA]">
                  <Icon className="w-5 h-5 text-[#1769AA] mb-2" />
                  <h2 className="text-sm font-semibold text-[#172B3A]">{item.title}</h2>
                  <p className="text-xs text-[#6B7280] mt-1 leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="onboard" className="section-container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 bg-white border border-[#E1E5EA] rounded p-6">
            <h2 className="text-lg font-bold text-[#172B3A] mb-3">Onboarding Process</h2>
            <ol className="space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded bg-[#1769AA] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                  1
                </span>
                <div>
                  <div className="font-semibold text-[#172B3A]">Submit Business Details</div>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Provide store name, owner contact, address, and required payment hardware.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded bg-[#1769AA] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                  2
                </span>
                <div>
                  <div className="font-semibold text-[#172B3A]">KYC &amp; Bank Verification</div>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Upload PAN, GST, or Shop registration proof for quick verification.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded bg-[#1769AA] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                  3
                </span>
                <div>
                  <div className="font-semibold text-[#172B3A]">Activation &amp; Deployment</div>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Receive QR standees, Soundbox, or POS setup with live settlement testing.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-8 bg-white border border-[#E1E5EA] rounded p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#172B3A]">Merchant Registration Form</h2>
            <p className="text-xs text-[#6B7280] mt-1 mb-5">
              Fill out your business details below to request merchant onboarding.
            </p>

            {submitResult && (
              <div
                className={`mb-5 p-4 rounded border text-sm ${
                  submitResult.type === 'success'
                    ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
                }`}
              >
                <div className="flex items-start gap-2">
                  {submitResult.type === 'success' && (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <p className="font-medium">{submitResult.message}</p>
                    {submitResult.referenceId && (
                      <p className="text-xs mt-1">
                        Application Reference ID:{' '}
                        <strong className="font-semibold">{submitResult.referenceId}</strong>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Business / Store Name *
                  </label>
                  <input
                    type="text"
                    {...register('businessName', { required: 'Business name is required' })}
                    className="input-field"
                    placeholder="e.g., Sharma General Store"
                  />
                  {errors.businessName && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.businessName.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Proprietor / Owner Name *
                  </label>
                  <input
                    type="text"
                    {...register('ownerName', { required: 'Owner name is required' })}
                    className="input-field"
                    placeholder="Full name"
                  />
                  {errors.ownerName && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.ownerName.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[0-9+\-\s]{10,15}$/,
                        message: 'Enter a valid 10-digit mobile number',
                      },
                    })}
                    className="input-field"
                    placeholder="98XXXXXXXX"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', { required: 'Valid email is required' })}
                    className="input-field"
                    placeholder="business@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Business Category *
                  </label>
                  <select {...register('businessType')} className="input-field">
                    <option value="Retail / Kirana Store">Retail / Kirana Store</option>
                    <option value="Restaurant / Cafe">Restaurant / Cafe</option>
                    <option value="Pharmacy / Healthcare">Pharmacy / Healthcare</option>
                    <option value="Wholesale / Distributor">Wholesale / Distributor</option>
                    <option value="Service Center / Clinic">Service Center / Clinic</option>
                    <option value="Fuel / Transport">Fuel / Transport</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Estimated Monthly Turnover
                  </label>
                  <select {...register('monthlyTurnover')} className="input-field">
                    <option value="Below ₹1 Lakh">Below ₹1 Lakh</option>
                    <option value="₹1 Lakh - ₹5 Lakhs">₹1 Lakh - ₹5 Lakhs</option>
                    <option value="₹5 Lakhs - ₹25 Lakhs">₹5 Lakhs - ₹25 Lakhs</option>
                    <option value="Above ₹25 Lakhs">Above ₹25 Lakhs</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1.5">
                  Solutions Required
                </label>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((srv) => {
                    const checked = selectedServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
                          checked
                            ? 'bg-[#1769AA] text-white border-[#1769AA]'
                            : 'bg-[#F5F7FA] text-[#252B33] border-[#E1E5EA]'
                        }`}
                      >
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">City *</label>
                  <input
                    type="text"
                    {...register('city', { required: 'City is required' })}
                    className="input-field"
                    placeholder="City"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">State *</label>
                  <input
                    type="text"
                    {...register('state', { required: 'State is required' })}
                    className="input-field"
                    placeholder="State"
                  />
                  {errors.state && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.state.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">Pincode *</label>
                  <input
                    type="text"
                    {...register('pincode', {
                      required: 'Pincode is required',
                      pattern: { value: /^[0-9]{6}$/, message: 'Enter 6-digit pincode' },
                    })}
                    className="input-field"
                    placeholder="122015"
                  />
                  {errors.pincode && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.pincode.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Shop / Business Address
                </label>
                <input
                  type="text"
                  {...register('address')}
                  className="input-field"
                  placeholder="Shop No., Street, Landmark"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    PAN Number (Optional)
                  </label>
                  <input
                    type="text"
                    {...register('panNumber')}
                    className="input-field uppercase"
                    placeholder="ABCDE1234F"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    GSTIN (Optional)
                  </label>
                  <input
                    type="text"
                    {...register('gstNumber')}
                    className="input-field uppercase"
                    placeholder="22AAAAA0000A1Z5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Upload KYC / Shop Document (Optional - PDF, JPG, PNG up to 5 MB)
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setKycFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-[#6B7280] file:mr-3 file:py-2 file:px-3 file:rounded file:border file:border-[#E1E5EA] file:text-xs file:font-medium file:bg-[#F5F7FA] file:text-[#172B3A] hover:file:bg-[#E1E5EA]"
                />
              </div>

              <div className="pt-2">
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Submitting Application...' : 'Submit Merchant Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
