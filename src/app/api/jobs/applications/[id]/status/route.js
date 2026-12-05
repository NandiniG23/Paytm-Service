import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import JobApplication from '@/models/JobApplication';
import '@/models/Job';

export async function PATCH(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { status, adminNotes } = await request.json();
    const application = await JobApplication.findById(params.id).populate(
      'job',
      'title department location'
    );
    if (!application) {
      return NextResponse.json({ message: 'Job application not found.' }, { status: 404 });
    }

    if (status) application.status = status;
    if (adminNotes !== undefined) application.adminNotes = adminNotes;
    await application.save();

    return NextResponse.json({ message: 'Application updated successfully.', application });
  } catch {
    return NextResponse.json({ message: 'Failed to update application.' }, { status: 500 });
  }
}
