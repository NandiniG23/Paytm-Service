'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  Store,
  Briefcase,
  FileCheck2,
  MessageSquare,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Building2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSite } from '@/context/SiteContext';

const adminNav = [
  { label: 'Overview & Analytics', href: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Services Catalog', href: '/admin/services', icon: Layers },
  { label: 'Merchant Onboarding', href: '/admin/merchants', icon: Store },
  { label: 'Job Vacancies', href: '/admin/jobs', icon: Briefcase },
  { label: 'Job Applications', href: '/admin/applications', icon: FileCheck2 },
  { label: 'Customer Inquiries', href: '/admin/inquiries', icon: MessageSquare },
  { label: 'Site Stats & Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const { company } = useSite();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#172B3A] text-white flex flex-col transform transition-transform duration-150 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#2A4154]">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#1769AA] rounded flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight">Admin Portal</span>
              <span className="block text-[11px] text-[#94A3B8] truncate max-w-[140px]">
                {company.companyName}
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#CBD5E1] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {adminNav.map((item) => {
            const Icon = item.icon;
            const isActive = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                  isActive
                    ? 'bg-[#1769AA] text-white'
                    : 'text-[#CBD5E1] hover:bg-[#213B4F] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#2A4154] space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-[#213B4F] hover:text-white rounded"
          >
            <ExternalLink className="w-4 h-4" />
            View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-[#FCA5A5] hover:bg-[#213B4F] rounded"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E1E5EA] px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded border border-[#E1E5EA] text-[#172B3A]"
              aria-label="Open sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold text-[#172B3A]">
              Business Operations &amp; Portal Administration
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="text-right hidden sm:block">
              <div className="font-semibold text-[#172B3A]">{user?.name}</div>
              <div className="text-[#6B7280]">{user?.email}</div>
            </div>
            <span className="px-2 py-1 rounded bg-[#F5F7FA] border border-[#E1E5EA] font-medium text-[#1769AA] uppercase">
              {user?.role}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
