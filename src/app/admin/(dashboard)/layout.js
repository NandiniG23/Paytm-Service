'use client';

import ProtectedRoute from '@/components/common/ProtectedRoute';
import AdminLayout from '@/components/layout/AdminLayout';

export default function DashboardLayout({ children }) {
  return (
    <ProtectedRoute>
      <AdminLayout>{children}</AdminLayout>
    </ProtectedRoute>
  );
}
