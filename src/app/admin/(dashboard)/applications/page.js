'use client';

import { useEffect, useState } from 'react';
import { Search, Eye, Trash2, Download, X } from 'lucide-react';
import api from '@/lib/apiClient';
import StatusBadge from '@/components/common/StatusBadge';

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [reviewStatus, setReviewStatus] = useState('New');
  const [reviewNotes, setReviewNotes] = useState('');

  const loadApplications = async () => {
    setLoading(true);
    try {
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const res = await api.get('/jobs/applications/admin', { params });
      setApplications(res.data.applications || []);
    } catch {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, [statusFilter, search]);

  const openReview = (app) => {
    setSelected(app);
    setReviewStatus(app.status);
    setReviewNotes(app.adminNotes || '');
  };

  const handleUpdate = async () => {
    try {
      await api.patch(`/jobs/applications/${selected._id}/status`, {
        status: reviewStatus,
        adminNotes: reviewNotes,
      });
      setSelected(null);
      loadApplications();
    } catch {
      alert('Failed to update application.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this candidate application?')) return;
    try {
      await api.delete(`/jobs/applications/${id}`);
      loadApplications();
    } catch {
      alert('Failed to delete application.');
    }
  };

  const handleDownloadResume = async (app) => {
    try {
      const res = await api.get(app.resumePath, { baseURL: '', responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', app.resumeOriginalName || 'resume.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert('Failed to download resume.');
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#172B3A]">Job Applications Management</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          Screen candidates, download resumes, and update recruitment stages.
        </p>
      </div>

      <div className="bg-white border border-[#E1E5EA] rounded p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidate name, email, city, ref ID..."
            className="input-field pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="All">All Stages</option>
          <option value="New">New</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interviewed">Interviewed</option>
          <option value="Hired">Hired</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-white border border-[#E1E5EA] rounded overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F5F7FA] border-b border-[#E1E5EA] text-xs font-semibold text-[#172B3A]">
              <th className="py-3 px-4">Ref ID</th>
              <th className="py-3 px-4">Candidate</th>
              <th className="py-3 px-4">Applied Position</th>
              <th className="py-3 px-4">Experience &amp; City</th>
              <th className="py-3 px-4">Stage</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E5EA]">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  Loading applications...
                </td>
              </tr>
            ) : applications.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  No job applications found.
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app._id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4 text-xs font-mono text-[#1769AA]">{app.referenceId}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#172B3A]">{app.applicantName}</div>
                    <div className="text-xs text-[#6B7280]">
                      {app.phone} &bull; {app.email}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#252B33]">
                    {app.job?.title || 'Deleted Position'}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#6B7280]">
                    {app.experienceYears} &bull; {app.city}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDownloadResume(app)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#1769AA] hover:bg-white"
                        title="Download Resume"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openReview(app)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#172B3A] hover:bg-white"
                        title="Review Candidate"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(app._id)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#DC3545] hover:bg-[#FEE2E2]"
                        title="Delete"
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
          <div className="bg-white border border-[#E1E5EA] rounded max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between pb-3 border-b border-[#E1E5EA]">
              <div>
                <h2 className="text-base font-bold text-[#172B3A]">{selected.applicantName}</h2>
                <p className="text-xs text-[#6B7280]">
                  {selected.job?.title} &bull; {selected.referenceId}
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
                <span className="text-[#6B7280]">Email / Phone: </span>
                <strong className="text-[#172B3A]">
                  {selected.email} / {selected.phone}
                </strong>
              </div>
              <div>
                <span className="text-[#6B7280]">City / Experience: </span>
                <strong className="text-[#172B3A]">
                  {selected.city} / {selected.experienceYears}
                </strong>
              </div>
              {selected.currentOrganization && (
                <div>
                  <span className="text-[#6B7280]">Current Organization: </span>
                  <strong className="text-[#172B3A]">{selected.currentOrganization}</strong>
                </div>
              )}
              {selected.coverNote && (
                <div className="p-3 rounded bg-[#F5F7FA] border border-[#E1E5EA] text-[#252B33]">
                  {selected.coverNote}
                </div>
              )}
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => handleDownloadResume(selected)}
                className="btn-secondary text-xs py-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume ({selected.resumeOriginalName})
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-[#E1E5EA] space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Recruitment Stage
                </label>
                <select
                  value={reviewStatus}
                  onChange={(e) => setReviewStatus(e.target.value)}
                  className="input-field"
                >
                  <option value="New">New</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interviewed">Interviewed</option>
                  <option value="Hired">Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Interviewer Notes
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
                  Save Decision
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
