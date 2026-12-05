import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Inquiry from '@/models/Inquiry';

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const inquiry = await Inquiry.findByIdAndDelete(params.id);
    if (!inquiry) {
      return NextResponse.json({ message: 'Inquiry not found.' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Inquiry deleted successfully.' });
  } catch {
    return NextResponse.json({ message: 'Failed to delete inquiry.' }, { status: 500 });
  }
}
