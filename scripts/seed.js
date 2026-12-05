require('dotenv').config();
const mongoose = require('mongoose');

const initialServices = [
  {
    title: 'UPI QR & Soundbox Activation',
    slug: 'upi-qr-soundbox-activation',
    category: 'Digital Payment Solutions',
    shortDescription:
      'Instant merchant QR standees and voice-enabled payment confirmation soundboxes with T+1 bank settlement.',
    fullDescription:
      'Complete setup of static and dynamic UPI QR codes along with multi-language payment soundboxes for retail stores, pharmacies, and service counters.',
    features: [
      'Zero MDR on standard UPI transactions',
      'Instant voice payment alerts in regional languages',
      'Direct settlement to registered business bank account',
      'On-site replacement and hardware support',
    ],
    turnaroundTime: '24 - 48 Hours',
    feeNote: 'Zero onboarding fee; device rental plans apply',
    isFeatured: true,
    displayOrder: 1,
  },
  {
    title: 'POS Card Machine & Terminal Setup',
    slug: 'pos-card-machine-terminal-setup',
    category: 'Digital Payment Solutions',
    shortDescription:
      'Android smart POS and BharatQR terminals supporting RuPay, Visa, Mastercard, and Tap & Pay.',
    fullDescription:
      'End-to-end deployment of wireless POS terminals for high-volume merchants requiring debit/credit card acceptance, EMI options, and printed customer receipts.',
    features: [
      'Accepts Debit, Credit, UPI, and NFC Tap & Pay',
      'Paper roll supply and terminal maintenance',
      'Consolidated daily settlement reporting',
    ],
    turnaroundTime: '3 - 5 Business Days',
    feeNote: 'Standard MDR & monthly terminal plan',
    isFeatured: true,
    displayOrder: 2,
  },
  {
    title: 'BBPS Utility Bill Payments & Recharges',
    slug: 'bbps-utility-bill-payments-recharges',
    category: 'Bill Payments & Recharges',
    shortDescription:
      'Electricity, water, piped gas, FASTag, broadband, DTH, and mobile recharge services under BBPS.',
    fullDescription:
      'Reliable assisted and self-service bill payment infrastructure connected to Bharat Bill Payment System (BBPS) with instant digital receipts.',
    features: [
      'Supports 200+ electricity, gas, and water boards',
      'Instant FASTag, DTH, and prepaid/postpaid recharges',
      'Printable and WhatsApp-ready transaction receipts',
    ],
    turnaroundTime: 'Instant',
    feeNote: 'As per BBPS operator guidelines',
    isFeatured: true,
    displayOrder: 3,
  },
  {
    title: 'Merchant KYC & Payment Gateway Onboarding',
    slug: 'merchant-kyc-payment-gateway-onboarding',
    category: 'Merchant Onboarding',
    shortDescription:
      'Guided merchant verification, document upload, bank validation, and payment gateway activation.',
    fullDescription:
      'Dedicated field and desk assistance to help retail shops, MSMEs, and online sellers complete KYC verification and activate digital payment acceptance.',
    features: [
      'Document verification for Proprietorship, Partnership & Pvt Ltd',
      'Online payment links and checkout API activation',
      'Dedicated onboarding relationship executive',
    ],
    turnaroundTime: '24 - 72 Hours',
    feeNote: 'No setup fee for standard retail accounts',
    isFeatured: true,
    displayOrder: 4,
  },
  {
    title: 'AePS, DMT & Business Banking Assistance',
    slug: 'aeps-dmt-business-banking-assistance',
    category: 'Banking & Financial Assistance',
    shortDescription:
      'Aadhaar Enabled Payment System (AePS), domestic money transfer, and current account opening support.',
    fullDescription:
      'Accessible local banking facilitation including biometric cash withdrawal, balance enquiry, domestic remittance, and merchant current account documentation.',
    features: [
      'Biometric Aadhaar cash withdrawal and mini statements',
      'IMPS / NEFT domestic money transfer support',
      'MSME current account & working capital documentation guidance',
    ],
    turnaroundTime: 'Same Day / 2 Business Days',
    feeNote: 'Regulated banking fee structure',
    isFeatured: true,
    displayOrder: 5,
  },
  {
    title: 'PAN, Udyam MSME & GST Registration Support',
    slug: 'pan-udyam-msme-gst-registration',
    category: 'Government & Documentation Services',
    shortDescription:
      'Assisted filing for new PAN cards, Udyam MSME certificates, Shop Act, and GST registration.',
    fullDescription:
      'Structured documentation support for individuals and small businesses seeking formal registration, tax compliance readiness, and digital certificates.',
    features: [
      'New PAN & correction application assistance',
      'Udyam MSME certificate generation',
      'GST & Shop & Establishment registration filing',
    ],
    turnaroundTime: '2 - 7 Business Days',
    feeNote: 'Government fees + nominal service charge',
    isFeatured: true,
    displayOrder: 6,
  },
  {
    title: 'Digital Billing, Inventory & Business Storefront',
    slug: 'digital-billing-inventory-storefront',
    category: 'Business Digital Solutions',
    shortDescription:
      'GST-ready billing software setup, WhatsApp catalogue ordering, and local business listing.',
    fullDescription:
      'Modernize neighbourhood retail operations with barcode billing, ledger management, digital invoice sharing, and Google Business Profile optimization.',
    features: [
      'GST-compliant thermal & PDF invoicing',
      'Customer credit ledger (Khata) & payment reminders',
      'Verified local business profile setup',
    ],
    turnaroundTime: '2 - 4 Business Days',
    feeNote: 'Annual / one-time setup plans',
    isFeatured: true,
    displayOrder: 7,
  },
  {
    title: 'Fintech Field & Operations Placement Desk',
    slug: 'fintech-field-operations-placement-desk',
    category: 'Job & Career Opportunities',
    shortDescription:
      'Recruitment and placement support for field sales executives, merchant onboarding officers, and support staff.',
    fullDescription:
      'Connect with verified regional openings across merchant acquisition, QR/POS deployment, customer support, and branch operations.',
    features: [
      'Direct screening and interview scheduling',
      'Field executive & territory coordinator roles',
      'Structured onboarding & product training',
    ],
    turnaroundTime: '3 - 7 Business Days',
    feeNote: 'Free for job applicants',
    isFeatured: false,
    displayOrder: 8,
  },
];

const initialJobs = [
  {
    title: 'Field Sales Executive - Merchant Onboarding',
    department: 'Merchant Acquisition',
    location: 'Gurugram / Delhi NCR',
    employmentType: 'Field Executive',
    experience: '0 - 2 Years',
    salaryRange: '₹18,000 - ₹26,000 / month + Incentives',
    openings: 8,
    description:
      'Visit retail stores, pharmacies, and local businesses to educate merchants on UPI QR, Soundbox, and POS solutions, collect KYC documents, and complete onboarding.',
    requirements: [
      'Minimum 12th Pass / Graduate in any discipline',
      'Two-wheeler with valid driving license preferred',
      'Good communication in Hindi and basic English',
      'Prior field sales or fintech onboarding experience is a plus',
    ],
    isActive: true,
  },
  {
    title: 'POS & Soundbox Technical Support Associate',
    department: 'Merchant Operations',
    location: 'Noida, Uttar Pradesh',
    employmentType: 'Full-Time',
    experience: '1 - 3 Years',
    salaryRange: '₹22,000 - ₹30,000 / month',
    openings: 4,
    description:
      'Handle merchant hardware installation, Soundbox troubleshooting, terminal swaps, and settlement query resolution across assigned city zones.',
    requirements: [
      'Diploma / Graduate with technical aptitude',
      'Familiarity with Android POS devices and payment networks',
      'Customer-first problem-solving mindset',
    ],
    isActive: true,
  },
  {
    title: 'KYC Verification & Back-Office Executive',
    department: 'Compliance & Operations',
    location: 'Gurugram, Haryana',
    employmentType: 'Full-Time',
    experience: '1 - 2 Years',
    salaryRange: '₹20,000 - ₹28,000 / month',
    openings: 3,
    description:
      'Review submitted merchant KYC documents (PAN, GST, bank proof), validate business details, and coordinate with field executives for quick turnaround.',
    requirements: [
      'Graduate in Commerce or Business Administration',
      'High attention to detail and spreadsheet proficiency',
      'Knowledge of KYC/AML verification norms',
    ],
    isActive: true,
  },
  {
    title: 'Customer Support & Bill Desk Coordinator',
    department: 'Customer Success',
    location: 'Jaipur, Rajasthan',
    employmentType: 'Full-Time',
    experience: '0 - 2 Years',
    salaryRange: '₹16,000 - ₹22,000 / month',
    openings: 5,
    description:
      'Assist walk-in and telephone customers with utility bill payments, documentation tracking, and merchant support ticket escalation.',
    requirements: [
      'Graduate with fluent Hindi & English communication',
      'Proficiency in MS Office and web portals',
      'Polite and structured customer handling skills',
    ],
    isActive: true,
  },
];

async function runSeed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/digital_services_portal';
  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);

  const { default: User } = await import('../src/models/User.js');
  const { default: Service } = await import('../src/models/Service.js');
  const { default: Job } = await import('../src/models/Job.js');
  const { default: SiteSettings } = await import('../src/models/SiteSettings.js');

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@finsevadigital.in').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      name: 'Portal Administrator',
      email: adminEmail,
      password: adminPassword,
      role: 'admin',
      isActive: true,
    });
    console.log(`Created admin user: ${adminEmail}`);
  } else {
    console.log(`Admin user already exists: ${adminEmail}`);
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany(initialServices);
    console.log(`Seeded ${initialServices.length} services.`);
  } else {
    console.log(`Services collection already has ${serviceCount} items.`);
  }

  const jobCount = await Job.countDocuments();
  if (jobCount === 0) {
    await Job.insertMany(initialJobs);
    console.log(`Seeded ${initialJobs.length} job vacancies.`);
  } else {
    console.log(`Jobs collection already has ${jobCount} items.`);
  }

  const settings = await SiteSettings.findOne({ key: 'default' });
  if (!settings) {
    await SiteSettings.create({
      key: 'default',
      stats: {
        merchantsOnboarded: 0,
        customersServed: 0,
        availableServices: initialServices.length,
        activeJobListings: initialJobs.length,
        autoSyncServicesAndJobs: true,
        autoSyncApprovedMerchants: true,
      },
    });
    console.log('Initialized default site settings.');
  }

  await mongoose.connection.close();
  console.log('Database seed complete.');
}

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
