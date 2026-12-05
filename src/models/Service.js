import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Digital Payment Solutions',
        'Bill Payments & Recharges',
        'Merchant Onboarding',
        'Banking & Financial Assistance',
        'Government & Documentation Services',
        'Business Digital Solutions',
        'Job & Career Opportunities',
      ],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: 300,
    },
    fullDescription: {
      type: String,
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    turnaroundTime: {
      type: String,
      trim: true,
      default: 'Same Day / 24-48 Hours',
    },
    feeNote: {
      type: String,
      trim: true,
      default: 'Contact for pricing',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Service || mongoose.model('Service', serviceSchema);
