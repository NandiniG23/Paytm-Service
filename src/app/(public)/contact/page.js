'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import api from '@/lib/apiClient';
import { useSite } from '@/context/SiteContext';

export default function ContactPage() {
  const { company } = useSite();
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      serviceCategory: 'General Inquiry',
    },
  });

  const onSubmit = async (data) => {
    try {
      setSubmitStatus(null);
      const res = await api.post('/inquiries', {
        ...data,
        source: 'Contact Page',
      });
      setSubmitStatus({
        type: 'success',
        message: `Thank you for contacting us. Reference ID: ${res.data.referenceId}.`,
      });
      reset();
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err.response?.data?.message || 'Unable to submit message. Please try again.',
      });
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-[75vh]">
      <section className="bg-white border-b border-[#E1E5EA] py-8">
        <div className="section-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-1">
            Contact Us
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A]">
            Get in Touch With Our Support Desk
          </h1>
          <p className="text-sm text-[#6B7280] mt-1.5 max-w-2xl">
            Reach out for merchant onboarding assistance, service queries, corporate partnerships, or
            recruitment inquiries.
          </p>
        </div>
      </section>

      <section className="section-container py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E1E5EA] rounded p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#172B3A]">Office &amp; Support Channels</h2>

            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#1769AA] mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-[#172B3A]">Corporate Office</div>
                <p className="text-[#6B7280] text-xs mt-0.5">{company.officeAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#1769AA] mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-[#172B3A]">Helpline &amp; WhatsApp</div>
                <p className="text-[#6B7280] text-xs mt-0.5">
                  Phone: {company.contactPhone}
                  <br />
                  WhatsApp: {company.whatsappNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Mail className="w-4 h-4 text-[#1769AA] mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-[#172B3A]">Email Support</div>
                <p className="text-[#6B7280] text-xs mt-0.5">{company.contactEmail}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Clock className="w-4 h-4 text-[#1769AA] mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-[#172B3A]">Working Hours</div>
                <p className="text-[#6B7280] text-xs mt-0.5">{company.officeHours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E1E5EA] rounded p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#172B3A] mb-1">Send Us a Message</h2>
            <p className="text-xs text-[#6B7280] mb-5">
              Our support team responds to all inquiries within one business day.
            </p>

            {submitStatus && (
              <div
                className={`mb-4 p-3 rounded border text-xs flex items-start gap-2 ${
                  submitStatus.type === 'success'
                    ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
                    : 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
                }`}
              >
                {submitStatus.type === 'success' && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{submitStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Full name is required' })}
                    className="input-field"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.name.message}</p>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email', { required: 'Valid email is required' })}
                    className="input-field"
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Service Category
                  </label>
                  <select {...register('serviceCategory')} className="input-field">
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Digital Payment Solutions">Digital Payment Solutions</option>
                    <option value="Bill Payments & Recharges">Bill Payments &amp; Recharges</option>
                    <option value="Merchant Onboarding">Merchant Onboarding</option>
                    <option value="Banking & Financial Assistance">
                      Banking &amp; Financial Assistance
                    </option>
                    <option value="Government & Documentation Services">
                      Government &amp; Documentation Services
                    </option>
                    <option value="Business Digital Solutions">Business Digital Solutions</option>
                    <option value="Job & Career Opportunities">Job &amp; Career Opportunities</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">Subject *</label>
                <input
                  type="text"
                  {...register('subject', { required: 'Subject is required' })}
                  className="input-field"
                  placeholder="How can we help you?"
                />
                {errors.subject && (
                  <p className="text-xs text-[#DC3545] mt-1">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">Message *</label>
                <textarea
                  rows={4}
                  {...register('message', { required: 'Message is required' })}
                  className="input-field"
                  placeholder="Write your query or business details..."
                />
                {errors.message && (
                  <p className="text-xs text-[#DC3545] mt-1">{errors.message.message}</p>
                )}
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
