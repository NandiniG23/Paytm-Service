import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import MerchantApplication from '@/models/MerchantApplication';
import { generateReferenceId, isValidEmail, isValidPhone, isValidPincode } from '@/lib/helpers';
import { saveUploadedFile } from '@/lib/upload';

export async function POST(request) {
  try {
    await connectDB();
    const formData = await request.formData();

    const businessName = String(formData.get('businessName') || '').trim();
    const ownerName = String(formData.get('ownerName') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const businessType = String(formData.get('businessType') || 'Retail / Kirana Store').trim();
    const monthlyTurnover = String(formData.get('monthlyTurnover') || '₹1 Lakh - ₹5 Lakhs').trim();
    const city = String(formData.get('city') || '').trim();
    const state = String(formData.get('state') || '').trim();
    const pincode = String(formData.get('pincode') || '').trim();
    const address = String(formData.get('address') || '').trim();
    const gstNumber = String(formData.get('gstNumber') || '').trim().toUpperCase();
    const panNumber = String(formData.get('panNumber') || '').trim().toUpperCase();
    const servicesRaw = formData.get('servicesRequested');
    const kycFile = formData.get('kycDocument');

    if (!businessName || !ownerName || !city || !state) {
      return NextResponse.json(
        { message: 'Business name, owner name, city, and state are required.' },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ message: 'Valid phone number is required.' }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ message: 'Valid email is required.' }, { status: 400 });
    }
    if (!isValidPincode(pincode)) {
      return NextResponse.json({ message: 'Valid 6-digit pincode is required.' }, { status: 400 });
    }

    let parsedServices = ['UPI QR & Soundbox'];
    if (typeof servicesRaw === 'string' && servicesRaw.trim()) {
      try {
        const jsonParsed = JSON.parse(servicesRaw);
        if (Array.isArray(jsonParsed) && jsonParsed.length > 0) parsedServices = jsonParsed;
      } catch {
        parsedServices = servicesRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    let savedKyc = null;
    if (kycFile && typeof kycFile !== 'string' && kycFile.size > 0) {
      savedKyc = await saveUploadedFile(kycFile, 'kyc', ['.pdf', '.jpg', '.jpeg', '.png']);
    }

    const application = await MerchantApplication.create({
      referenceId: generateReferenceId('MRC'),
      businessName,
      ownerName,
      phone,
      email,
      businessType,
      servicesRequested: parsedServices,
      monthlyTurnover,
      city,
      state,
      pincode,
      address,
      gstNumber,
      panNumber,
      kycDocumentPath: savedKyc ? savedKyc.publicPath : '',
      kycDocumentName: savedKyc ? savedKyc.originalName : '',
    });

    return NextResponse.json(
      {
        message: 'Merchant onboarding application submitted successfully.',
        referenceId: application.referenceId,
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Failed to submit merchant application.' },
      { status: 400 }
    );
  }
}
