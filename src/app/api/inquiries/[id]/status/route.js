import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Inquiry from '@/models/Inquiry';

export async function PATCH(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { status, adminNotes } = await request.json();
    const inquiry = await Inquiry.findById(params.id);
    if (!inquiry) {
      return NextResponse.json({ message: 'Inquiry not found.' }, { status: 404 });
    }

    if (status) inquiry.status = status;
    if (adminNotes !== undefined) inquiry.adminNotes = adminNotes;
    await inquiry.save();

    return NextResponse.json({ message: 'Inquiry updated successfully.', inquiry });
  } catch {
    return NextResponse.json({ message: 'Failed to update inquiry.' }, { status: 500 });
  }
}
