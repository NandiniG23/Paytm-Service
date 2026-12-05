'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '@/lib/apiClient';
import StatusBadge from '@/components/common/StatusBadge';

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const loadJobs = async () => {
    setLoading(true);
    try {
      const res = await api.get('/jobs/admin');
      setJobs(res.data.jobs || []);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const openCreateModal = () => {
    setEditing(null);
    reset({
      title: '',
      department: 'Merchant Acquisition',
      location: '',
      employmentType: 'Full-Time',
      experience: '0 - 2 Years',
      salaryRange: '₹18,000 - ₹25,000 / month',
      openings: 1,
      description: '',
      requirements: '',
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (job) => {
    setEditing(job);
    reset({
      title: job.title,
      department: job.department,
      location: job.location,
      employmentType: job.employmentType,
      experience: job.experience,
      salaryRange: job.salaryRange,
      openings: job.openings,
      description: job.description,
      requirements: (job.requirements || []).join('\n'),
      isActive: Boolean(job.isActive),
    });
    setModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      setFeedback(null);
      if (editing) {
        await api.put(`/jobs/${editing._id}`, data);
        setFeedback({ type: 'success', text: 'Job listing updated successfully.' });
      } else {
        await api.post('/jobs', data);
        setFeedback({ type: 'success', text: 'New job vacancy published.' });
      }
      setModalOpen(false);
      loadJobs();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save job vacancy.',
      });
    }
  };

  const toggleActive = async (job) => {
    try {
      await api.put(`/jobs/${job._id}`, { isActive: !job.isActive });
      loadJobs();
    } catch {
      setFeedback({ type: 'error', text: 'Failed to update job status.' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job vacancy?')) return;
    try {
      await api.delete(`/jobs/${id}`);
      setFeedback({ type: 'success', text: 'Job vacancy deleted.' });
      loadJobs();
    } catch {
      setFeedback({ type: 'error', text: 'Failed to delete job vacancy.' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#172B3A]">Job Vacancies Management</h1>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Publish, edit, close, or delete career opportunities listed on the website.
          </p>
        </div>
        <button type="button" onClick={openCreateModal} className="btn-primary shrink-0">
          <Plus className="w-4 h-4" />
          Post New Job
        </button>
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

      <div className="bg-white border border-[#E1E5EA] rounded overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F5F7FA] border-b border-[#E1E5EA] text-xs font-semibold text-[#172B3A]">
              <th className="py-3 px-4">Role Title</th>
              <th className="py-3 px-4">Department &amp; Type</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Applicants</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E5EA]">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  Loading job postings...
                </td>
              </tr>
            ) : jobs.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-xs text-[#6B7280]">
                  No job postings found.
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr key={job._id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#172B3A]">{job.title}</div>
                    <div className="text-xs text-[#6B7280]">{job.salaryRange}</div>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <div>{job.department}</div>
                    <div className="text-[#6B7280]">{job.employmentType}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#252B33]">{job.location}</td>
                  <td className="py-3 px-4 text-xs font-semibold text-[#1769AA] tabular-nums">
                    {job.applicationsCount || 0}
                  </td>
                  <td className="py-3 px-4">
                    <button type="button" onClick={() => toggleActive(job)}>
                      <StatusBadge status={job.isActive ? 'Active' : 'Closed'} />
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(job)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#172B3A] hover:bg-white"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(job._id)}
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white border border-[#E1E5EA] rounded max-w-xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E1E5EA]">
              <h2 className="text-base font-bold text-[#172B3A]">
                {editing ? 'Edit Job Vacancy' : 'Publish New Job Vacancy'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded hover:bg-[#F5F7FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Job Title *
                </label>
                <input
                  type="text"
                  {...register('title', { required: 'Title is required' })}
                  className="input-field"
                />
                {errors.title && (
                  <p className="text-xs text-[#DC3545] mt-1">{errors.title.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Department *
                  </label>
                  <input
                    type="text"
                    {...register('department', { required: 'Department is required' })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Employment Type *
                  </label>
                  <select {...register('employmentType')} className="input-field">
                    <option value="Full-Time">Full-Time</option>
                    <option value="Field Executive">Field Executive</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    {...register('location', { required: 'Location is required' })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Experience
                  </label>
                  <input type="text" {...register('experience')} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Openings
                  </label>
                  <input type="number" min={1} {...register('openings')} className="input-field" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Salary Range
                </label>
                <input type="text" {...register('salaryRange')} className="input-field" />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Role Description *
                </label>
                <textarea
                  rows={3}
                  {...register('description', { required: 'Description is required' })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Requirements (One per line)
                </label>
                <textarea rows={3} {...register('requirements')} className="input-field" />
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#172B3A]">
                <input type="checkbox" {...register('isActive')} />
                Published &amp; Accepting Applications
              </label>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Saving...' : editing ? 'Update Job' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
