'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '@/lib/apiClient';
import StatusBadge from '@/components/common/StatusBadge';

const CATEGORIES = [
  'Digital Payment Solutions',
  'Bill Payments & Recharges',
  'Merchant Onboarding',
  'Banking & Financial Assistance',
  'Government & Documentation Services',
  'Business Digital Solutions',
  'Job & Career Opportunities',
];

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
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

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await api.get('/services/admin');
      setServices(res.data.services || []);
    } catch {
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const openCreateModal = () => {
    setEditing(null);
    reset({
      title: '',
      category: CATEGORIES[0],
      shortDescription: '',
      fullDescription: '',
      features: '',
      turnaroundTime: '24 - 48 Hours',
      feeNote: 'Contact for pricing',
      displayOrder: services.length + 1,
      isFeatured: false,
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (srv) => {
    setEditing(srv);
    reset({
      title: srv.title,
      category: srv.category,
      shortDescription: srv.shortDescription,
      fullDescription: srv.fullDescription || '',
      features: (srv.features || []).join('\n'),
      turnaroundTime: srv.turnaroundTime || '',
      feeNote: srv.feeNote || '',
      displayOrder: srv.displayOrder ?? 0,
      isFeatured: Boolean(srv.isFeatured),
      isActive: Boolean(srv.isActive),
    });
    setModalOpen(true);
  };

  const onSubmit = async (data) => {
    try {
      setFeedback(null);
      if (editing) {
        await api.put(`/services/${editing._id}`, data);
        setFeedback({ type: 'success', text: 'Service updated successfully.' });
      } else {
        await api.post('/services', data);
        setFeedback({ type: 'success', text: 'New service created successfully.' });
      }
      setModalOpen(false);
      loadServices();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save service.',
      });
    }
  };

  const toggleActive = async (srv) => {
    try {
      await api.put(`/services/${srv._id}`, { isActive: !srv.isActive });
      loadServices();
    } catch {
      setFeedback({ type: 'error', text: 'Could not update status.' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service permanently?')) return;
    try {
      await api.delete(`/services/${id}`);
      setFeedback({ type: 'success', text: 'Service deleted.' });
      loadServices();
    } catch {
      setFeedback({ type: 'error', text: 'Failed to delete service.' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#172B3A]">Services Catalog Management</h1>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Create, edit, activate, or remove services displayed on the public website.
          </p>
        </div>
        <button type="button" onClick={openCreateModal} className="btn-primary shrink-0">
          <Plus className="w-4 h-4" />
          Add New Service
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
              <th className="py-3 px-4">Service Title</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">TAT</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E1E5EA]">
            {loading ? (
              <tr>
                <td colSpan={5} className="p-6 text-xs text-[#6B7280]">
                  Loading services...
                </td>
              </tr>
            ) : services.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-xs text-[#6B7280]">
                  No services found. Click &ldquo;Add New Service&rdquo; to create one.
                </td>
              </tr>
            ) : (
              services.map((srv) => (
                <tr key={srv._id} className="hover:bg-[#F5F7FA]">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#172B3A]">{srv.title}</div>
                    <div className="text-xs text-[#6B7280] line-clamp-1">{srv.shortDescription}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#252B33]">{srv.category}</td>
                  <td className="py-3 px-4 text-xs text-[#6B7280]">{srv.turnaroundTime}</td>
                  <td className="py-3 px-4">
                    <button type="button" onClick={() => toggleActive(srv)}>
                      <StatusBadge status={srv.isActive ? 'Active' : 'Inactive'} />
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(srv)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#172B3A] hover:bg-white"
                        title="Edit service"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(srv._id)}
                        className="p-1.5 rounded border border-[#E1E5EA] text-[#DC3545] hover:bg-[#FEE2E2]"
                        title="Delete service"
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
                {editing ? 'Edit Service' : 'Add New Service'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded hover:bg-[#F5F7FA] text-[#6B7280]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Service Title *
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
                    Category *
                  </label>
                  <select {...register('category')} className="input-field">
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Turnaround Time
                  </label>
                  <input type="text" {...register('turnaroundTime')} className="input-field" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  {...register('shortDescription', { required: 'Short description is required' })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Detailed Description
                </label>
                <textarea rows={3} {...register('fullDescription')} className="input-field" />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B3A] mb-1">
                  Key Features (One per line)
                </label>
                <textarea rows={3} {...register('features')} className="input-field" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">Fee Note</label>
                  <input type="text" {...register('feeNote')} className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#172B3A] mb-1">
                    Display Order
                  </label>
                  <input type="number" {...register('displayOrder')} className="input-field" />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#172B3A]">
                  <input type="checkbox" {...register('isActive')} />
                  Active (Visible on website)
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-[#172B3A]">
                  <input type="checkbox" {...register('isFeatured')} />
                  Featured Service
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn-primary">
                  {isSubmitting ? 'Saving...' : editing ? 'Update Service' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
