import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import JobApplication from '@/models/JobApplication';
import { deleteUploadedFile } from '@/lib/upload';

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const application = await JobApplication.findByIdAndDelete(params.id);
    if (!application) {
      return NextResponse.json({ message: 'Application not found.' }, { status: 404 });
    }

    await deleteUploadedFile(application.resumePath);
    return NextResponse.json({ message: 'Application deleted successfully.' });
  } catch {
    return NextResponse.json({ message: 'Failed to delete application.' }, { status: 500 });
  }
}
