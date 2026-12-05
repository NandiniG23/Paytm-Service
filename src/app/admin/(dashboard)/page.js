'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Store, Briefcase, FileCheck2, MessageSquare, Layers } from 'lucide-react';
import api from '@/lib/apiClient';
import StatusBadge from '@/components/common/StatusBadge';

const STATUS_COLORS = ['#1769AA', '#198754', '#172B3A', '#6B7280', '#DC3545'];

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/site/dashboard')
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-sm text-[#6B7280]">Loading dashboard analytics...</div>;
  }

  if (!data) {
    return (
      <div className="bg-white border border-[#E1E5EA] rounded p-6 text-sm text-[#DC3545]">
        Failed to load dashboard metrics. Verify backend and MongoDB connection.
      </div>
    );
  }

  const { kpis, charts, recent } = data;

  const kpiCards = [
    {
      label: 'Merchant Applications',
      value: kpis.totalMerchants,
      sub: `${kpis.pendingMerchants} pending review • ${kpis.approvedMerchants} approved`,
      icon: Store,
      href: '/admin/merchants',
    },
    {
      label: 'Active Services',
      value: kpis.activeServices,
      sub: `${kpis.totalServices} total services in catalog`,
      icon: Layers,
      href: '/admin/services',
    },
    {
      label: 'Active Job Listings',
      value: kpis.activeJobs,
      sub: `${kpis.totalJobs} total job postings`,
      icon: Briefcase,
      href: '/admin/jobs',
    },
    {
      label: 'Job Applications',
      value: kpis.totalJobApps,
      sub: `${kpis.newJobApps} new unreviewed applicants`,
      icon: FileCheck2,
      href: '/admin/applications',
    },
    {
      label: 'Customer Inquiries',
      value: kpis.totalInquiries,
      sub: `${kpis.newInquiries} new open inquiries`,
      icon: MessageSquare,
      href: '/admin/inquiries',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-[#172B3A]">Executive Dashboard</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          Live operational metrics, onboarding pipeline, and submission analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-white border border-[#E1E5EA] rounded p-4 hover:border-[#1769AA] transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#6B7280]">{card.label}</span>
                <Icon className="w-4 h-4 text-[#1769AA]" />
              </div>
              <div className="text-2xl font-bold text-[#172B3A] tabular-nums">{card.value}</div>
              <div className="text-[11px] text-[#6B7280] mt-1">{card.sub}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-[#E1E5EA] rounded p-5">
          <h2 className="text-sm font-bold text-[#172B3A] mb-1">6-Month Portal Activity Trend</h2>
          <p className="text-xs text-[#6B7280] mb-4">
            Monthly volume of merchant onboarding requests, job applications, and customer inquiries.
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E5EA" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#6B7280' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="merchants" name="Merchants" fill="#1769AA" radius={[2, 2, 0, 0]} />
                <Bar dataKey="jobApps" name="Job Applications" fill="#172B3A" radius={[2, 2, 0, 0]} />
                <Bar dataKey="inquiries" name="Inquiries" fill="#198754" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white border border-[#E1E5EA] rounded p-5">
          <h2 className="text-sm font-bold text-[#172B3A] mb-1">Merchant Pipeline Status</h2>
          <p className="text-xs text-[#6B7280] mb-4">
            Distribution of merchant onboarding applications.
          </p>
          {charts.merchantByStatus.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-xs text-[#6B7280]">
              No merchant applications recorded yet.
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={charts.merchantByStatus}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={2}
                  >
                    {charts.merchantByStatus.map((entry, idx) => (
                      <Cell key={entry.name} fill={STATUS_COLORS[idx % STATUS_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E1E5EA] rounded">
          <div className="px-4 py-3 border-b border-[#E1E5EA] flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172B3A]">Recent Merchants</h3>
            <Link href="/admin/merchants" className="text-xs text-[#1769AA] hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-[#E1E5EA]">
            {recent.merchants.length === 0 ? (
              <p className="p-4 text-xs text-[#6B7280]">No merchant applications yet.</p>
            ) : (
              recent.merchants.map((m) => (
                <div key={m._id} className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#172B3A] truncate">
                      {m.businessName}
                    </div>
                    <div className="text-[11px] text-[#6B7280] truncate">
                      {m.ownerName} &bull; {m.city}
                    </div>
                  </div>
                  <StatusBadge status={m.status} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white border border-[#E1E5EA] rounded">
          <div className="px-4 py-3 border-b border-[#E1E5EA] flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172B3A]">Recent Job Applicants</h3>
            <Link href="/admin/applications" className="text-xs text-[#1769AA] hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-[#E1E5EA]">
            {recent.jobApps.length === 0 ? (
              <p className="p-4 text-xs text-[#6B7280]">No job applications yet.</p>
            ) : (
              recent.jobApps.map((app) => (
                <div key={app._id} className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#172B3A] truncate">
                      {app.applicantName}
                    </div>
                    <div className="text-[11px] text-[#6B7280] truncate">
                      {app.job?.title || 'Position'}
                    </div>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white border border-[#E1E5EA] rounded">
          <div className="px-4 py-3 border-b border-[#E1E5EA] flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#172B3A]">Recent Inquiries</h3>
            <Link href="/admin/inquiries" className="text-xs text-[#1769AA] hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-[#E1E5EA]">
            {recent.inquiries.length === 0 ? (
              <p className="p-4 text-xs text-[#6B7280]">No inquiries yet.</p>
            ) : (
              recent.inquiries.map((inq) => (
                <div key={inq._id} className="p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#172B3A] truncate">
                      {inq.subject}
                    </div>
                    <div className="text-[11px] text-[#6B7280] truncate">{inq.name}</div>
                  </div>
                  <StatusBadge status={inq.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
