import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Job from '@/models/Job';
import JobApplication from '@/models/JobApplication';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const jobs = await Job.find().sort({ createdAt: -1 });
    const appCounts = await JobApplication.aggregate([
      { $group: { _id: '$job', count: { $sum: 1 } } },
    ]);
    const countMap = {};
    appCounts.forEach((item) => {
      if (item._id) countMap[item._id.toString()] = item.count;
    });

    const jobsWithCounts = jobs.map((job) => ({
      ...job.toObject(),
      applicationsCount: countMap[job._id.toString()] || 0,
    }));

    return NextResponse.json({ jobs: jobsWithCounts });
  } catch {
    return NextResponse.json({ message: 'Failed to load job listings.' }, { status: 500 });
  }
}
