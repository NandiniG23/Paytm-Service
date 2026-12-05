'use client';

import { useEffect, useState } from 'react';
import { Search, Eye, Trash2, Download, X, Plus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '@/lib/apiClient';
import StatusBadge from '@/components/common/StatusBadge';

export default function AdminMerchantsPage() {
  const [merchants, setMerchants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [reviewStatus, setReviewStatus] = useState('Pending');
  const [reviewNotes, setReviewNotes] = useState('');
  const [createOpen, setCreateOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const loadMerchants = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const res = await api.get('/merchants/admin', { params });
      setMerchants(res.data.merchants || []);
    } catch {
      setMerchants([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMerchants();
  }, [statusFilter, search]);

  const openDetails = (merchant) => {
    setSelected(merchant);
    setReviewStatus(merchant.status);
    setReviewNotes(merchant.adminNotes || '');
  };

  const handleUpdateStatus = async () => {
    try {
      await api.patch(`/merchants/${selected._id}/status`, {
        status: reviewStatus,
        adminNotes: reviewNotes,
      });
      setSelected(null);
      loadMerchants();
    } catch {
      alert('Failed to update merchant status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this merchant record?')) return;
    try {
      await api.delete(`/merchants/${id}`);
      loadMerchants();
    } catch {
      alert('Failed to delete merchant.');
    }
  };

  const handleDownloadKyc = async (merchant) => {
    try {
      const res = await api.get(merchant.kycDocumentPath, { baseURL: '', responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', merchant.kycDocumentName || 'kyc-document');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Failed to download KYC document.');
    }
  };

  const onCreateMerchant = async (data) => {
    try {
      await api.post('/merchants/admin', data);
      setCreateOpen(false);
      reset();
      loadMerchants();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add merchant.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#172B3A]">Merchant Onboarding Management</h1>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Review applications, inspect KYC files, approve merchants, or record manual entries.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            reset({ businessType: 'Retail / Kirana Store', status: 'Approved' });
            setCreateOpen(true);
          }}
          className="btn-primary shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Merchant
        </button>
      </div>

      <div className="bg-white border border-[#E1E5EA] rounded p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search business, owner, phone, ref ID..."
            className="input-field pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Under Review">Under Review</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-white border border-[#E1E5EA] rounded overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F5F7FA] border-b border-[#E1E5EA] text-xs font-semibold text-[#172B3A]">
              <th className="py-3 px-4">Ref ID</th>
              <th className="py-3 px-4">Business &amp; Owner</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E5EA]">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  Loading merchant records...
                </td>
              </tr>
            ) : merchants.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  No merchant applications match your filter.
                </td>
              </tr>
            ) : (
              merchants.map((m) => (
                <tr key={m._id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4 text-xs font-mono text-[#1769AA]">{m.referenceId}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#172B3A]">{m.businessName}</div>
                    <div className="text-xs text-[#6B7280]">
                      {m.ownerName} &bull; {m.businessType}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <div>{m.phone}</div>
                    <div className="text-[#6B7280]">{m.email}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#252B33]">
                    {m.city}, {m.state} ({m.pincode})
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={m.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openDetails(m)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#172B3A] hover:bg-white"
                        title="Review application"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(m._id)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#DC3545] hover:bg-[#FEE2E2]"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E1E5EA] rounded max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-[#E1E5EA]">
              <div>
                <h2 className="text-base font-bold text-[#172B3A]">{selected.businessName}</h2>
                <p className="text-xs text-[#6B7280]">Reference: {selected.referenceId}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1 rounded hover:bg-[#F5F7FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[#6B7280] block">Owner Name</span>
                <strong className="text-[#172B3A]">{selected.ownerName}</strong>
              </div>
              <div>
                <span className="text-[#6B7280] block">Business Type</span>
                <strong className="text-[#172B3A]">{selected.businessType}</strong>
              </div>
              <div>
                <span className="text-[#6B7280] block">Phone / Email</span>
                <strong className="text-[#172B3A]">
                  {selected.phone} / {selected.email}
                </strong>
              </div>
              <div>
                <span className="text-[#6B7280] block">Monthly Turnover</span>
                <strong className="text-[#172B3A]">{selected.monthlyTurnover}</strong>
              </div>
              <div>
                <span className="text-[#6B7280] block">PAN / GST</span>
                <strong className="text-[#172B3A]">
                  {selected.panNumber || 'N/A'} / {selected.gstNumber || 'N/A'}
                </strong>
              </div>
              <div>
                <span className="text-[#6B7280] block">Location</span>
                <strong className="text-[#172B3A]">
                  {selected.address ? `${selected.address}, ` : ''}
                  {selected.city}, {selected.state} - {selected.pincode}
                </strong>
              </div>
            </div>

            <div className="mt-3 text-xs">
              <span className="text-[#6B7280] block mb-1">Solutions Requested</span>
              <div className="flex flex-wrap gap-1.5">
                {(selected.servicesRequested || []).map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#172B3A]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {selected.kycDocumentPath && (
              <div className="mt-4 p-3 rounded border border-[#E1E5EA] bg-[#F5F7FA] flex items-center justify-between">
                <span className="text-xs text-[#172B3A] truncate">
                  KYC Document: {selected.kycDocumentName}
                </span>
                <button
                  type="button"
                  onClick={() => handleDownloadKyc(selected)}
                  className="btn-secondary py-1 px-2.5 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-[#E1E5EA] space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Application Status
                </label>
                <select
                  value={reviewStatus}
                  onChange={(e) => setReviewStatus(e.target.value)}
                  className="input-field"
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Admin Review Notes
                </label>
                <textarea
                  rows={2}
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  className="input-field"
                  placeholder="Verification remarks or assigned executive..."
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setSelected(null)} className="btn-secondary">
                  Close
                </button>
                <button type="button" onClick={handleUpdateStatus} className="btn-primary">
                  Save Status
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {createOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E1E5EA] rounded max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E1E5EA]">
              <h2 className="text-base font-bold text-[#172B3A]">Add Merchant Record</h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-1 rounded hover:bg-[#F5F7FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onCreateMerchant)} className="mt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  {...register('businessName', { required: true })}
                  placeholder="Business Name *"
                  className="input-field"
                />
                <input
                  type="text"
                  {...register('ownerName', { required: true })}
                  placeholder="Owner Name *"
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  {...register('phone', { required: true })}
                  placeholder="Phone *"
                  className="input-field"
                />
                <input
                  type="email"
                  {...register('email', { required: true })}
                  placeholder="Email *"
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  {...register('city', { required: true })}
                  placeholder="City *"
                  className="input-field"
                />
                <input
                  type="text"
                  {...register('state', { required: true })}
                  placeholder="State *"
                  className="input-field"
                />
                <input
                  type="text"
                  {...register('pincode', { required: true })}
                  placeholder="Pincode *"
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select {...register('businessType')} className="input-field">
                  <option value="Retail / Kirana Store">Retail / Kirana Store</option>
                  <option value="Restaurant / Cafe">Restaurant / Cafe</option>
                  <option value="Pharmacy / Healthcare">Pharmacy / Healthcare</option>
                  <option value="Wholesale / Distributor">Wholesale / Distributor</option>
                  <option value="Other">Other</option>
                </select>
                <select {...register('status')} className="input-field">
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Saving...' : 'Save Merchant'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
