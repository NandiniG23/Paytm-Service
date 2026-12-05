import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Inquiry from '@/models/Inquiry';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { subject: regex },
        { referenceId: regex },
      ];
    }

    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 });
    return NextResponse.json({ inquiries });
  } catch {
    return NextResponse.json({ message: 'Failed to load inquiries.' }, { status: 500 });
  }
}
