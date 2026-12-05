import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import SiteSettings from '@/models/SiteSettings';
import Service from '@/models/Service';
import Job from '@/models/Job';
import MerchantApplication from '@/models/MerchantApplication';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectDB();
    let settings = await SiteSettings.findOne({ key: 'default' });
    if (!settings) {
      settings = await SiteSettings.create({ key: 'default' });
    }

    const [activeServicesCount, activeJobsCount, approvedMerchantsCount] = await Promise.all([
      Service.countDocuments({ isActive: true }),
      Job.countDocuments({ isActive: true }),
      MerchantApplication.countDocuments({ status: 'Approved' }),
    ]);

    const statsObj = settings.stats.toObject ? settings.stats.toObject() : settings.stats;
    const resolvedStats = {
      merchantsOnboarded: statsObj.autoSyncApprovedMerchants
        ? Math.max(statsObj.merchantsOnboarded, approvedMerchantsCount)
        : statsObj.merchantsOnboarded,
      customersServed: statsObj.customersServed,
      availableServices: statsObj.autoSyncServicesAndJobs
        ? activeServicesCount
        : statsObj.availableServices,
      activeJobListings: statsObj.autoSyncServicesAndJobs
        ? activeJobsCount
        : statsObj.activeJobListings,
    };

    return NextResponse.json({
      company: {
        companyName: settings.companyName,
        tagline: settings.tagline,
        contactEmail: settings.contactEmail,
        contactPhone: settings.contactPhone,
        whatsappNumber: settings.whatsappNumber,
        officeAddress: settings.officeAddress,
        officeHours: settings.officeHours,
      },
      stats: resolvedStats,
    });
  } catch {
    return NextResponse.json({ message: 'Failed to load site configuration.' }, { status: 500 });
  }
}
