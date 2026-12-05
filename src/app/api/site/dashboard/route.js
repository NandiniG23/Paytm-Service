import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Service from '@/models/Service';
import MerchantApplication from '@/models/MerchantApplication';
import Job from '@/models/Job';
import JobApplication from '@/models/JobApplication';
import Inquiry from '@/models/Inquiry';

export const dynamic = 'force-dynamic';

function getLastSixMonthsLabels() {
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleString('en-IN', { month: 'short', year: '2-digit' });
    months.push({ key, label, merchants: 0, jobApps: 0, inquiries: 0 });
  }
  return months;
}

export async function GET(request) {
  try {
    const auth = await requireAdminUser(request);
    if (auth.error) {
      return NextResponse.json({ message: auth.error }, { status: auth.status });
    }

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const [
      totalServices,
      activeServices,
      totalMerchants,
      pendingMerchants,
      approvedMerchants,
      totalJobs,
      activeJobs,
      totalJobApps,
      newJobApps,
      totalInquiries,
      newInquiries,
      merchantStatusCounts,
      jobAppStatusCounts,
      serviceCategoryCounts,
      recentMerchants,
      recentJobApps,
      recentInquiries,
      merchantMonthly,
      jobAppMonthly,
      inquiryMonthly,
    ] = await Promise.all([
      Service.countDocuments(),
      Service.countDocuments({ isActive: true }),
      MerchantApplication.countDocuments(),
      MerchantApplication.countDocuments({ status: { $in: ['Pending', 'Under Review'] } }),
      MerchantApplication.countDocuments({ status: 'Approved' }),
      Job.countDocuments(),
      Job.countDocuments({ isActive: true }),
      JobApplication.countDocuments(),
      JobApplication.countDocuments({ status: 'New' }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'New' }),
      MerchantApplication.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      JobApplication.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Service.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
      MerchantApplication.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('referenceId businessName ownerName city status createdAt'),
      JobApplication.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('job', 'title')
        .select('referenceId applicantName status createdAt job'),
      Inquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select('referenceId name subject status createdAt'),
      MerchantApplication.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, count: { $sum: 1 } } },
      ]),
      JobApplication.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, count: { $sum: 1 } } },
      ]),
      Inquiry.aggregate([
        { $match: { createdAt: { $gte: sixMonthsAgo } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, count: { $sum: 1 } } },
      ]),
    ]);

    const monthlyTrend = getLastSixMonthsLabels();
    const mapByKey = Object.fromEntries(monthlyTrend.map((m) => [m.key, m]));
    merchantMonthly.forEach((m) => {
      if (mapByKey[m._id]) mapByKey[m._id].merchants = m.count;
    });
    jobAppMonthly.forEach((m) => {
      if (mapByKey[m._id]) mapByKey[m._id].jobApps = m.count;
    });
    inquiryMonthly.forEach((m) => {
      if (mapByKey[m._id]) mapByKey[m._id].inquiries = m.count;
    });

    return NextResponse.json({
      kpis: {
        totalServices,
        activeServices,
        totalMerchants,
        pendingMerchants,
        approvedMerchants,
        totalJobs,
        activeJobs,
        totalJobApps,
        newJobApps,
        totalInquiries,
        newInquiries,
      },
      charts: {
        monthlyTrend,
        merchantByStatus: merchantStatusCounts.map((s) => ({ name: s._id, value: s.count })),
        jobAppsByStatus: jobAppStatusCounts.map((s) => ({ name: s._id, value: s.count })),
        servicesByCategory: serviceCategoryCounts.map((c) => ({ name: c._id, count: c.count })),
      },
      recent: {
        merchants: recentMerchants,
        jobApps: recentJobApps,
        inquiries: recentInquiries,
      },
    });
  } catch {
    return NextResponse.json({ message: 'Failed to load dashboard analytics.' }, { status: 500 });
  }
}
