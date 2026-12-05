'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Search, MapPin, Briefcase, Clock, IndianRupee, X, CheckCircle2 } from 'lucide-react';
import api from '@/lib/apiClient';

function CareersContent() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [employmentType, setEmploymentType] = useState('All');
  const [activeJob, setActiveJob] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (employmentType !== 'All') params.employmentType = employmentType;
    if (searchTerm.trim()) params.search = searchTerm.trim();

    api
      .get('/jobs', { params })
      .then((res) => {
        const list = res.data.jobs || [];
        setJobs(list);
        const preselectId = searchParams.get('job');
        if (preselectId) {
          const match = list.find((j) => j._id === preselectId);
          if (match) setActiveJob(match);
        }
      })
      .catch(() => setJobs([]))
      .finally(() => setLoading(false));
  }, [employmentType, searchTerm, searchParams]);

  const openApplicationModal = (job) => {
    setSubmitStatus(null);
    setResumeFile(null);
    reset();
    setActiveJob(job);
  };

  const onApplySubmit = async (data) => {
    if (!resumeFile) {
      setSubmitStatus({
        type: 'error',
        message: 'Please attach your resume (PDF, DOC, or DOCX).',
      });
      return;
    }

    try {
      setSubmitStatus(null);
      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (v !== undefined && v !== null) formData.append(k, v);
      });
      formData.append('resume', resumeFile);

      const res = await api.post(`/jobs/${activeJob._id}/apply`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSubmitStatus({
        type: 'success',
        message: `Application submitted successfully (Reference: ${res.data.referenceId}).`,
      });
      reset();
      setResumeFile(null);
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err.response?.data?.message || 'Unable to submit application.',
      });
    }
  };

  return (
    <div className="bg-[#F5F7FA] min-h-[75vh]">
      <section className="bg-white border-b border-[#E1E5EA] py-8">
        <div className="section-container">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1769AA] mb-1">
            Careers &amp; Employment Opportunities
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#172B3A]">
            Open Positions Across Field &amp; Operations
          </h1>
          <p className="text-sm text-[#6B7280] mt-1.5 max-w-2xl">
            Explore verified job openings in merchant acquisition, POS technical support, KYC
            verification, and customer service.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by job title, city, or department..."
                className="input-field pl-9"
              />
            </div>

            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="input-field sm:w-52"
            >
              <option value="All">All Employment Types</option>
              <option value="Full-Time">Full-Time</option>
              <option value="Field Executive">Field Executive</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
        </div>
      </section>

      <section className="section-container py-8">
        {loading ? (
          <div className="bg-white border border-[#E1E5EA] rounded p-6 text-sm text-[#6B7280]">
            Loading open positions...
          </div>
        ) : jobs.length === 0 ? (
          <div className="bg-white border border-[#E1E5EA] rounded p-6 text-sm text-[#6B7280]">
            No active vacancies match your search criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job._id} className="bg-white border border-[#E1E5EA] rounded p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#1769AA]">
                        {job.employmentType}
                      </span>
                      <span className="text-xs text-[#6B7280]">
                        {job.openings} {job.openings === 1 ? 'Opening' : 'Openings'}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-[#172B3A]">{job.title}</h2>

                    <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-[#6B7280]">
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5" />
                        {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        Experience: {job.experience}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#172B3A]">
                        <IndianRupee className="w-3.5 h-3.5" />
                        {job.salaryRange}
                      </span>
                    </div>

                    <p className="text-sm text-[#252B33] mt-3 leading-relaxed">{job.description}</p>

                    {job.requirements?.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-semibold text-[#172B3A] mb-1">Requirements:</p>
                        <ul className="list-disc list-inside text-xs text-[#6B7280] space-y-1">
                          {job.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => openApplicationModal(job)}
                      className="btn-primary w-full lg:w-auto"
                    >
                      Apply for Position
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {activeJob && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E1E5EA] rounded max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#E1E5EA]">
              <div>
                <h3 className="text-base font-bold text-[#172B3A]">Apply for {activeJob.title}</h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {activeJob.department} &bull; {activeJob.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                className="p-1 rounded hover:bg-[#F5F7FA] text-[#6B7280]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitStatus && (
              <div
                className={`mt-4 p-3 rounded border text-xs flex items-start gap-2 ${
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

            <form onSubmit={handleSubmit(onApplySubmit)} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">Full Name *</label>
                <input
                  type="text"
                  {...register('applicantName', { required: 'Full name is required' })}
                  className="input-field"
                  placeholder="Enter your full name"
                />
                {errors.applicantName && (
                  <p className="text-xs text-[#DC3545] mt-1">{errors.applicantName.message}</p>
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
                    placeholder="you@example.com"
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Current City *
                  </label>
                  <input
                    type="text"
                    {...register('city', { required: 'City is required' })}
                    className="input-field"
                    placeholder="e.g., Gurugram"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#DC3545] mt-1">{errors.city.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Relevant Experience
                  </label>
                  <input
                    type="text"
                    {...register('experienceYears')}
                    className="input-field"
                    placeholder="e.g., 1.5 Years / Fresher"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Current / Last Organization (Optional)
                </label>
                <input
                  type="text"
                  {...register('currentOrganization')}
                  className="input-field"
                  placeholder="Company name"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Upload Resume (PDF, DOC, DOCX up to 5 MB) *
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-[#6B7280] file:mr-3 file:py-2 file:px-3 file:rounded file:border file:border-[#E1E5EA] file:text-xs file:font-medium file:bg-[#F5F7FA] file:text-[#172B3A] hover:file:bg-[#E1E5EA]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Brief Note (Optional)
                </label>
                <textarea
                  rows={2}
                  {...register('coverNote')}
                  className="input-field"
                  placeholder="Mention availability or preferred location..."
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveJob(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CareersPage() {
  return (
    <Suspense
      fallback={
        <div className="section-container py-12 text-sm text-[#6B7280]">Loading careers...</div>
      }
    >
      <CareersContent />
    </Suspense>
  );
}
