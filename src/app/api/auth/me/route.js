import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const auth = await requireAdminUser(request);
  if (auth.error) {
    return NextResponse.json({ message: auth.error }, { status: auth.status });
  }

  return NextResponse.json({
    user: {
      id: auth.user._id,
      name: auth.user.name,
      email: auth.user.email,
      role: auth.user.role,
      lastLoginAt: auth.user.lastLoginAt,
    },
  });
}
