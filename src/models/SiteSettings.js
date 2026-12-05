import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'default',
      unique: true,
    },
    companyName: {
      type: String,
      default: 'Paytm Service',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Digital Payment, Merchant Onboarding & Business Solutions',
      trim: true,
    },
    contactEmail: {
      type: String,
      default: 'support@finsevadigital.in',
      trim: true,
    },
    contactPhone: {
      type: String,
      default: '+91 1800-120-4820',
      trim: true,
    },
    whatsappNumber: {
      type: String,
      default: '+91 98110 48200',
      trim: true,
    },
    officeAddress: {
      type: String,
      default: '4th Floor, Trade Tower, Sector 18, Gurugram, Haryana 122015',
      trim: true,
    },
    officeHours: {
      type: String,
      default: 'Monday - Saturday, 9:30 AM - 6:30 PM IST',
      trim: true,
    },
    stats: {
      merchantsOnboarded: {
        type: Number,
        default: 0,
        min: 0,
      },
      customersServed: {
        type: Number,
        default: 0,
        min: 0,
      },
      availableServices: {
        type: Number,
        default: 0,
        min: 0,
      },
      activeJobListings: {
        type: Number,
        default: 0,
        min: 0,
      },
      autoSyncServicesAndJobs: {
        type: Boolean,
        default: true,
      },
      autoSyncApprovedMerchants: {
        type: Boolean,
        default: true,
      },
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);
