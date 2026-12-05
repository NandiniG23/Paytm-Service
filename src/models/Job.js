import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    employmentType: {
      type: String,
      required: true,
      enum: ['Full-Time', 'Part-Time', 'Contract', 'Field Executive', 'Internship'],
      default: 'Full-Time',
    },
    experience: {
      type: String,
      trim: true,
      default: '0 - 2 Years',
    },
    salaryRange: {
      type: String,
      trim: true,
      default: 'Competitive + Incentives',
    },
    openings: {
      type: Number,
      default: 1,
      min: 1,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
      trim: true,
    },
    requirements: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    applicationDeadline: {
      type: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Job || mongoose.model('Job', jobSchema);
