import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { requireAdminUser } from '@/lib/auth';
import Job from '@/models/Job';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const employmentType = searchParams.get('employmentType');
    const department = searchParams.get('department');
    const limit = Number(searchParams.get('limit') || 0);

    const filter = { isActive: true };
    if (employmentType && employmentType !== 'All') filter.employmentType = employmentType;
    if (department && department !== 'All') filter.department = department;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { title: regex },
        { location: regex },
        { department: regex },
        { description: regex },
      ];
    }

    let query = Job.find(filter).sort({ createdAt: -1 });
    if (limit > 0) query = query.limit(limit);

    const jobs = await query;
    return NextResponse.json({ jobs });
  } catch {
    return NextResponse.json({ message: 'Failed to load job listings.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const body = await request.json();
    const {
      title,
      department,
      location,
      employmentType,
      experience,
      salaryRange,
      openings,
      description,
      requirements,
      isActive,
      applicationDeadline,
    } = body;

    if (!title?.trim() || !department?.trim() || !location?.trim() || !description?.trim()) {
      return NextResponse.json(
        { message: 'Title, department, location, and description are required.' },
        { status: 400 }
      );
    }

    const job = await Job.create({
      title: title.trim(),
      department: department.trim(),
      location: location.trim(),
      employmentType,
      experience,
      salaryRange,
      openings: Number(openings) || 1,
      description: description.trim(),
      requirements: Array.isArray(requirements)
        ? requirements
        : typeof requirements === 'string'
        ? requirements
            .split('\n')
            .map((r) => r.trim())
            .filter(Boolean)
        : [],
      isActive: isActive !== undefined ? Boolean(isActive) : true,
      applicationDeadline: applicationDeadline || undefined,
    });

    return NextResponse.json({ message: 'Job vacancy published successfully.', job }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Failed to create job vacancy.' },
      { status: 500 }
    );
  }
}
