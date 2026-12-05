import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Job from '@/models/Job';
import JobApplication from '@/models/JobApplication';
import { generateReferenceId, isValidEmail, isValidPhone } from '@/lib/helpers';
import { saveUploadedFile } from '@/lib/upload';

export async function POST(request, { params }) {
  try {
    await connectDB();
    const job = await Job.findById(params.id);
    if (!job || !job.isActive) {
      return NextResponse.json(
        { message: 'This job position is no longer accepting applications.' },
        { status: 404 }
      );
    }

    const formData = await request.formData();
    const applicantName = String(formData.get('applicantName') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const city = String(formData.get('city') || '').trim();
    const experienceYears = String(formData.get('experienceYears') || 'Fresher').trim();
    const currentOrganization = String(formData.get('currentOrganization') || '').trim();
    const coverNote = String(formData.get('coverNote') || '').trim();
    const resumeFile = formData.get('resume');

    if (!applicantName || !city) {
      return NextResponse.json(
        { message: 'Full name and city are required.' },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ message: 'Valid email address is required.' }, { status: 400 });
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json({ message: 'Valid phone number is required.' }, { status: 400 });
    }
    if (!resumeFile || typeof resumeFile === 'string' || resumeFile.size === 0) {
      return NextResponse.json(
        { message: 'Please upload your resume (PDF, DOC, or DOCX).' },
        { status: 400 }
      );
    }

    const savedResume = await saveUploadedFile(resumeFile, 'resumes', ['.pdf', '.doc', '.docx']);

    const application = await JobApplication.create({
      referenceId: generateReferenceId('JOB'),
      job: job._id,
      applicantName,
      email,
      phone,
      city,
      experienceYears,
      currentOrganization,
      coverNote,
      resumePath: savedResume.publicPath,
      resumeOriginalName: savedResume.originalName,
    });

    return NextResponse.json(
      {
        message: 'Job application submitted successfully.',
        referenceId: application.referenceId,
        application,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: error.message || 'Failed to submit job application.' },
      { status: 400 }
    );
  }
}
