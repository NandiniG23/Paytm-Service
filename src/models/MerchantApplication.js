import mongoose from 'mongoose';

const merchantApplicationSchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      unique: true,
      required: true,
    },
    businessName: {
      type: String,
      required: [true, 'Business name is required'],
      trim: true,
    },
    ownerName: {
      type: String,
      required: [true, 'Owner name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    businessType: {
      type: String,
      required: [true, 'Business type is required'],
      enum: [
        'Retail / Kirana Store',
        'Restaurant / Cafe',
        'Pharmacy / Healthcare',
        'Wholesale / Distributor',
        'Service Center / Clinic',
        'Fuel / Transport',
        'Other',
      ],
    },
    servicesRequested: {
      type: [String],
      required: true,
      default: ['UPI QR & Soundbox'],
    },
    monthlyTurnover: {
      type: String,
      enum: ['Below ₹1 Lakh', '₹1 Lakh - ₹5 Lakhs', '₹5 Lakhs - ₹25 Lakhs', 'Above ₹25 Lakhs'],
      default: '₹1 Lakh - ₹5 Lakhs',
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    pincode: {
      type: String,
      required: [true, 'Pincode is required'],
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    gstNumber: {
      type: String,
      trim: true,
      uppercase: true,
    },
    panNumber: {
      type: String,
      trim: true,
      uppercase: true,
    },
    kycDocumentPath: {
      type: String,
      default: '',
    },
    kycDocumentName: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.models.MerchantApplication ||
  mongoose.model('MerchantApplication', merchantApplicationSchema);
