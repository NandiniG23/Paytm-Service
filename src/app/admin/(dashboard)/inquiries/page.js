'use client';

import { useEffect, useState } from 'react';
import { Search, Eye, Trash2, X } from 'lucide-react';
import api from '@/lib/apiClient';
import StatusBadge from '@/components/common/StatusBadge';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [reviewStatus, setReviewStatus] = useState('New');
  const [reviewNotes, setReviewNotes] = useState('');

  const loadInquiries = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const res = await api.get('/inquiries/admin', { params });
      setInquiries(res.data.inquiries || []);
    } catch {
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
  }, [statusFilter, search]);

  const openDetails = (inq) => {
    setSelected(inq);
    setReviewStatus(inq.status);
    setReviewNotes(inq.adminNotes || '');
  };

  const handleUpdate = async () => {
    try {
      await api.patch(`/inquiries/${selected._id}/status`, {
        status: reviewStatus,
        adminNotes: reviewNotes,
      });
      setSelected(null);
      loadInquiries();
    } catch {
      alert('Failed to update inquiry.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    try {
      await api.delete(`/inquiries/${id}`);
      loadInquiries();
    } catch {
      alert('Failed to delete inquiry.');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#172B3A]">Customer &amp; Service Inquiries</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          Track contact messages and service requests submitted from the public portal.
        </p>
      </div>

      <div className="bg-white border border-[#E1E5EA] rounded p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, subject, phone, ref ID..."
            className="input-field pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="bg-white border border-[#E1E5EA] rounded overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F5F7FA] border-b border-[#E1E5EA] text-xs font-semibold text-[#172B3A]">
              <th className="py-3 px-4">Ref ID</th>
              <th className="py-3 px-4">Sender</th>
              <th className="py-3 px-4">Category &amp; Subject</th>
              <th className="py-3 px-4">Source</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E5EA]">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  Loading inquiries...
                </td>
              </tr>
            ) : inquiries.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  No inquiries found.
                </td>
              </tr>
            ) : (
              inquiries.map((inq) => (
                <tr key={inq._id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4 text-xs font-mono text-[#1769AA]">{inq.referenceId}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#172B3A]">{inq.name}</div>
                    <div className="text-xs text-[#6B7280]">
                      {inq.phone} &bull; {inq.email}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-xs font-medium text-[#172B3A]">{inq.subject}</div>
                    <div className="text-[11px] text-[#6B7280]">{inq.serviceCategory}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#6B7280]">{inq.source}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={inq.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openDetails(inq)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#172B3A] hover:bg-white"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(inq._id)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#DC3545] hover:bg-[#FEE2E2]"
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
          <div className="bg-white border border-[#E1E5EA] rounded max-w-lg w-full p-6">
            <div className="flex items-start justify-between pb-3 border-b border-[#E1E5EA]">
              <div>
                <h2 className="text-base font-bold text-[#172B3A]">{selected.subject}</h2>
                <p className="text-xs text-[#6B7280]">
                  {selected.name} &bull; {selected.referenceId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1 rounded hover:bg-[#F5F7FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <div>
                <span className="text-[#6B7280]">Contact: </span>
                <strong className="text-[#172B3A]">
                  {selected.phone} / {selected.email}
                </strong>
              </div>
              {selected.companyName && (
                <div>
                  <span className="text-[#6B7280]">Company: </span>
                  <strong className="text-[#172B3A]">{selected.companyName}</strong>
                </div>
              )}
              <div className="p-3 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#252B33] whitespace-pre-wrap">
                {selected.message}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#E1E5EA] space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">Status</label>
                <select
                  value={reviewStatus}
                  onChange={(e) => setReviewStatus(e.target.value)}
                  className="input-field"
                >
                  <option value="New">New</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Resolution Notes
                </label>
                <textarea
                  rows={2}
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  className="input-field"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setSelected(null)} className="btn-secondary">
                  Close
                </button>
                <button type="button" onClick={handleUpdate} className="btn-primary">
                  Update Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
