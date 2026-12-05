import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import JobApplication from '@/models/JobApplication';
import '@/models/Job';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const jobId = searchParams.get('jobId');
    const search = searchParams.get('search');

    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (jobId && jobId !== 'All') filter.job = jobId;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { applicantName: regex },
        { email: regex },
        { phone: regex },
        { city: regex },
        { referenceId: regex },
      ];
    }

    const applications = await JobApplication.find(filter)
      .populate('job', 'title department location employmentType')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications });
  } catch {
    return NextResponse.json({ message: 'Failed to load job applications.' }, { status: 500 });
  }
}
