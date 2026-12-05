'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Building2, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSite } from '@/context/SiteContext';

export default function AdminLoginPage() {
  const { user, login } = useAuth();
  const { company } = useSite();
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    if (user) {
      router.replace('/admin');
    }
  }, [user, router]);

  const onSubmit = async (data) => {
    try {
      setErrorMsg('');
      await login(data.email, data.password);
      router.replace('/admin');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#E1E5EA] rounded p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-9 h-9 bg-[#1769AA] rounded flex items-center justify-center text-white">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#172B3A]">Administrator Sign In</h1>
            <p className="text-xs text-[#6B7280]">{company.companyName}</p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded border border-[#FECACA] bg-[#FEE2E2] text-xs text-[#991B1B]">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#172B3A] mb-1">
              Administrator Email
            </label>
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              className="input-field"
              placeholder="admin@finsevadigital.in"
            />
            {errors.email && (
              <p className="text-xs text-[#DC3545] mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172B3A] mb-1">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="input-field"
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="text-xs text-[#DC3545] mt-1">{errors.password.message}</p>
            )}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            <Lock className="w-4 h-4" />
            {isSubmitting ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#E1E5EA] flex items-center justify-between text-xs text-[#6B7280]">
          <Link href="/" className="text-[#1769AA] hover:underline">
            &larr; Return to Public Website
          </Link>
          <span>JWT Protected Portal</span>
        </div>
      </div>
    </div>
  );
}
