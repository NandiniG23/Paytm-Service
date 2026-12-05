import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import MerchantApplication from '@/models/MerchantApplication';

export async function PATCH(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { status, adminNotes } = await request.json();
    const merchant = await MerchantApplication.findById(params.id);
    if (!merchant) {
      return NextResponse.json({ message: 'Merchant application not found.' }, { status: 404 });
    }

    if (status) merchant.status = status;
    if (adminNotes !== undefined) merchant.adminNotes = adminNotes;
    await merchant.save();

    return NextResponse.json({ message: 'Merchant status updated successfully.', merchant });
  } catch {
    return NextResponse.json({ message: 'Failed to update merchant status.' }, { status: 500 });
  }
}
