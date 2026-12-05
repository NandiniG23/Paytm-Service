import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import MerchantApplication from '@/models/MerchantApplication';
import { deleteUploadedFile } from '@/lib/upload';

export async function DELETE(request, { params }) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const merchant = await MerchantApplication.findByIdAndDelete(params.id);
    if (!merchant) {
      return NextResponse.json({ message: 'Merchant application not found.' }, { status: 404 });
    }

    await deleteUploadedFile(merchant.kycDocumentPath);
    return NextResponse.json({ message: 'Merchant record deleted successfully.' });
  } catch {
    return NextResponse.json({ message: 'Failed to delete merchant record.' }, { status: 500 });
  }
}
