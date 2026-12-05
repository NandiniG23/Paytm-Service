import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import MerchantApplication from '@/models/MerchantApplication';
import { generateReferenceId, isValidEmail } from '@/lib/helpers';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { businessName: regex },
        { ownerName: regex },
        { phone: regex },
        { city: regex },
        { referenceId: regex },
      ];
    }

    const merchants = await MerchantApplication.find(filter).sort({ createdAt: -1 });
    return NextResponse.json({ merchants });
  } catch {
    return NextResponse.json({ message: 'Failed to fetch merchant applications.' }, { status: 500 });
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
      businessName,
      ownerName,
      phone,
      email,
      businessType,
      servicesRequested,
      monthlyTurnover,
      city,
      state,
      pincode,
      address,
      gstNumber,
      panNumber,
      status,
      adminNotes,
    } = body;

    if (!businessName || !ownerName || !phone || !isValidEmail(email) || !city || !state || !pincode) {
      return NextResponse.json(
        { message: 'Please fill all required merchant fields.' },
        { status: 400 }
      );
    }

    const merchant = await MerchantApplication.create({
      referenceId: generateReferenceId('MRC'),
      businessName,
      ownerName,
      phone,
      email,
      businessType: businessType || 'Retail / Kirana Store',
      servicesRequested: Array.isArray(servicesRequested)
        ? servicesRequested
        : ['UPI QR & Soundbox'],
      monthlyTurnover: monthlyTurnover || '₹1 Lakh - ₹5 Lakhs',
      city,
      state,
      pincode,
      address,
      gstNumber,
      panNumber,
      status: status || 'Approved',
      adminNotes: adminNotes || '',
    });

    return NextResponse.json(
      { message: 'Merchant record created successfully.', merchant },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Failed to create merchant record.' },
      { status: 500 }
    );
  }
}
