import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import SiteSettings from '@/models/SiteSettings';
import Service from '@/models/Service';
import Job from '@/models/Job';
import MerchantApplication from '@/models/MerchantApplication';

export const dynamic = 'force-dynamic';

async function getOrCreateSettings() {
  let settings = await SiteSettings.findOne({ key: 'default' });
  if (!settings) {
    settings = await SiteSettings.create({ key: 'default' });
  }
  return settings;
}

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const settings = await getOrCreateSettings();
    const [activeServicesCount, activeJobsCount, approvedMerchantsCount] = await Promise.all([
      Service.countDocuments({ isActive: true }),
      Job.countDocuments({ isActive: true }),
      MerchantApplication.countDocuments({ status: 'Approved' }),
    ]);

    return NextResponse.json({
      settings,
      liveCounts: {
        activeServicesCount,
        activeJobsCount,
        approvedMerchantsCount,
      },
    });
  } catch {
    return NextResponse.json({ message: 'Failed to load settings.' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const body = await request.json();
    const settings = await getOrCreateSettings();
    const companyFields = [
      'companyName',
      'tagline',
      'contactEmail',
      'contactPhone',
      'whatsappNumber',
      'officeAddress',
      'officeHours',
    ];

    companyFields.forEach((field) => {
      if (body[field] !== undefined) settings[field] = body[field];
    });

    if (body.stats) {
      const s = body.stats;
      if (s.merchantsOnboarded !== undefined) {
        settings.stats.merchantsOnboarded = Math.max(0, Number(s.merchantsOnboarded) || 0);
      }
      if (s.customersServed !== undefined) {
        settings.stats.customersServed = Math.max(0, Number(s.customersServed) || 0);
      }
      if (s.availableServices !== undefined) {
        settings.stats.availableServices = Math.max(0, Number(s.availableServices) || 0);
      }
      if (s.activeJobListings !== undefined) {
        settings.stats.activeJobListings = Math.max(0, Number(s.activeJobListings) || 0);
      }
      if (s.autoSyncServicesAndJobs !== undefined) {
        settings.stats.autoSyncServicesAndJobs = Boolean(s.autoSyncServicesAndJobs);
      }
      if (s.autoSyncApprovedMerchants !== undefined) {
        settings.stats.autoSyncApprovedMerchants = Boolean(s.autoSyncApprovedMerchants);
      }
    }

    await settings.save();
    return NextResponse.json({ message: 'Site settings updated successfully.', settings });
  } catch {
    return NextResponse.json({ message: 'Failed to update site settings.' }, { status: 500 });
  }
}
