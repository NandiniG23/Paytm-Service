'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '@/lib/apiClient';
import { useSite } from '@/context/SiteContext';

export default function AdminSettingsPage() {
  const { refreshSiteData } = useSite();
  const [liveCounts, setLiveCounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [pwFeedback, setPwFeedback] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const {
    register: registerPw,
    handleSubmit: handleSubmitPw,
    reset: resetPw,
    formState: { isSubmitting: isUpdatingPw },
  } = useForm();

  useEffect(() => {
    api
      .get('/site/admin')
      .then((res) => {
        const s = res.data.settings;
        setLiveCounts(res.data.liveCounts);
        reset({
          companyName: s.companyName,
          tagline: s.tagline,
          contactEmail: s.contactEmail,
          contactPhone: s.contactPhone,
          whatsappNumber: s.whatsappNumber,
          officeAddress: s.officeAddress,
          officeHours: s.officeHours,
          merchantsOnboarded: s.stats?.merchantsOnboarded ?? 0,
          customersServed: s.stats?.customersServed ?? 0,
          availableServices: s.stats?.availableServices ?? 0,
          activeJobListings: s.stats?.activeJobListings ?? 0,
          autoSyncServicesAndJobs: s.stats?.autoSyncServicesAndJobs ?? true,
          autoSyncApprovedMerchants: s.stats?.autoSyncApprovedMerchants ?? true,
        });
      })
      .finally(() => setLoading(false));
  }, [reset]);

  const onSaveSettings = async (data) => {
    try {
      setFeedback(null);
      await api.put('/site/admin', {
        companyName: data.companyName,
        tagline: data.tagline,
        contactEmail: data.contactEmail,
        contactPhone: data.contactPhone,
        whatsappNumber: data.whatsappNumber,
        officeAddress: data.officeAddress,
        officeHours: data.officeHours,
        stats: {
          merchantsOnboarded: Number(data.merchantsOnboarded) || 0,
          customersServed: Number(data.customersServed) || 0,
          availableServices: Number(data.availableServices) || 0,
          activeJobListings: Number(data.activeJobListings) || 0,
          autoSyncServicesAndJobs: Boolean(data.autoSyncServicesAndJobs),
          autoSyncApprovedMerchants: Boolean(data.autoSyncApprovedMerchants),
        },
      });
      await refreshSiteData();
      setFeedback({ type: 'success', text: 'Site statistics and company details updated.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update settings.',
      });
    }
  };

  const onChangePassword = async (data) => {
    try {
      setPwFeedback(null);
      const res = await api.put('/auth/password', data);
      if (res.data.token) {
        localStorage.setItem('finseva_admin_token', res.data.token);
      }
      resetPw();
      setPwFeedback({ type: 'success', text: 'Administrator password updated.' });
    } catch (err) {
      setPwFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update password.',
      });
    }
  };

  if (loading) {
    return <div className="text-sm text-[#6B7280]">Loading site settings...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl font-bold text-[#172B3A]">Site Statistics &amp; Company Settings</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          Manage the public statistics displayed on the homepage and update corporate contact details.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded border text-xs ${
            feedback.type === 'success'
              ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
              : 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSaveSettings)} className="space-y-6">
        <div className="bg-white border border-[#E1E5EA] rounded p-6 space-y-4">
          <div className="border-b border-[#E1E5EA] pb-3">
            <h2 className="text-sm font-bold text-[#172B3A]">Homepage Dynamic Statistics</h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Live database counts: {liveCounts?.approvedMerchantsCount || 0} approved merchants,{' '}
              {liveCounts?.activeServicesCount || 0} active services,{' '}
              {liveCounts?.activeJobsCount || 0} active jobs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Total Merchants Onboarded
              </label>
              <input
                type="number"
                min={0}
                {...register('merchantsOnboarded')}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Total Customers Served
              </label>
              <input
                type="number"
                min={0}
                {...register('customersServed')}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Available Services
              </label>
              <input
                type="number"
                min={0}
                {...register('availableServices')}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Active Job Listings
              </label>
              <input
                type="number"
                min={0}
                {...register('activeJobListings')}
                className="input-field"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-1">
            <label className="inline-flex items-center gap-2 text-xs text-[#172B3A]">
              <input type="checkbox" {...register('autoSyncServicesAndJobs')} />
              Auto-sync Available Services &amp; Active Jobs from database counts
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[#172B3A]">
              <input type="checkbox" {...register('autoSyncApprovedMerchants')} />
              Use Approved Merchants DB count when higher
            </label>
          </div>
        </div>

        <div className="bg-white border border-[#E1E5EA] rounded p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#172B3A] border-b border-[#E1E5EA] pb-3">
            Company Branding &amp; Contact Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Company Name
              </label>
              <input type="text" {...register('companyName')} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">Tagline</label>
              <input type="text" {...register('tagline')} className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Support Email
              </label>
              <input type="email" {...register('contactEmail')} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Helpline Phone
              </label>
              <input type="text" {...register('contactPhone')} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                WhatsApp Number
              </label>
              <input type="text" {...register('whatsappNumber')} className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Office Address
              </label>
              <input type="text" {...register('officeAddress')} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172B3A] mb-1">
                Office Hours
              </label>
              <input type="text" {...register('officeHours')} className="input-field" />
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving...' : 'Save Settings & Statistics'}
            </button>
          </div>
        </div>
      </form>

      <div className="bg-white border border-[#E1E5EA] rounded p-6 space-y-4">
        <h2 className="text-sm font-bold text-[#172B3A] border-b border-[#E1E5EA] pb-3">
          Change Administrator Password
        </h2>
        {pwFeedback && (
          <div
            className={`p-3 rounded border text-xs ${
              pwFeedback.type === 'success'
                ? 'bg-[#D1FAE5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
            }`}
          >
            {pwFeedback.text}
          </div>
        )}
        <form
          onSubmit={handleSubmitPw(onChangePassword)}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-medium text-[#172B3A] mb-1">
              Current Password
            </label>
            <input
              type="password"
              {...registerPw('currentPassword', { required: true })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#172B3A] mb-1">
              New Password (min 6 chars)
            </label>
            <input
              type="password"
              {...registerPw('newPassword', { required: true, minLength: 6 })}
              className="input-field"
            />
          </div>
          <div>
            <button type="submit" disabled={isUpdatingPw} className="btn-dark w-full">
              {isUpdatingPw ? 'Updating...' : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
