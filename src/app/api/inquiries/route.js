import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Inquiry from '@/models/Inquiry';
import { generateReferenceId, isValidEmail, isValidPhone } from '@/lib/helpers';

export async function POST(request) {
  try {
    await connectDB();
    const { name, email, phone, companyName, serviceCategory, subject, message, source } =
      await request.json();

    if (!name?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json(
        { message: 'Name, subject, and message are required.' },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ message: 'Valid email is required.' }, { status: 400 });
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ message: 'Valid phone number is required.' }, { status: 400 });
    }

    const inquiry = await Inquiry.create({
      referenceId: generateReferenceId('INQ'),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      companyName: companyName || '',
      serviceCategory: serviceCategory || 'General Inquiry',
      subject: subject.trim(),
      message: message.trim(),
      source: source || 'Contact Page',
    });

    return NextResponse.json(
      {
        message: 'Inquiry submitted successfully. Our team will reach out shortly.',
        referenceId: inquiry.referenceId,
        inquiry,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Failed to submit inquiry.' },
      { status: 500 }
    );
  }
}
