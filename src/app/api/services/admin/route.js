import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Service from '@/models/Service';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const services = await Service.find().sort({ displayOrder: 1, createdAt: -1 });
    return NextResponse.json({ services });
  } catch {
    return NextResponse.json({ message: 'Failed to load services.' }, { status: 500 });
  }
}
