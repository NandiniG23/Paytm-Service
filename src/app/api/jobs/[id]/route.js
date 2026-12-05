import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Job from '@/models/Job';

export async function PUT(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const job = await Job.findById(params.id);
    if (!job) {
      return NextResponse.json({ message: 'Job listing not found.' }, { status: 404 });
    }

    const body = await request.json();
    const fields = [
      'title',
      'department',
      'location',
      'employmentType',
      'experience',
      'salaryRange',
      'openings',
      'description',
      'isActive',
      'applicationDeadline',
    ];

    fields.forEach((field) => {
      if (body[field] !== undefined) job[field] = body[field];
    });

    if (body.requirements !== undefined) {
      job.requirements = Array.isArray(body.requirements)
        ? body.requirements
        : typeof body.requirements === 'string'
        ? body.requirements
            .split('\n')
            .map((r) => r.trim())
            .filter(Boolean)
        : [];
    }

    await job.save();
    return NextResponse.json({ message: 'Job listing updated successfully.', job });
  } catch {
    return NextResponse.json({ message: 'Failed to update job listing.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const job = await Job.findByIdAndDelete(params.id);
    if (!job) {
      return NextResponse.json({ message: 'Job listing not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Job listing deleted successfully.' });
  } catch {
    return NextResponse.json({ message: 'Failed to delete job listing.' }, { status: 500 });
  }
}
