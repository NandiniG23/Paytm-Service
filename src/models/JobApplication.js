import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      unique: true,
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job reference is required'],
    },
    applicantName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    experienceYears: {
      type: String,
      trim: true,
      default: 'Fresher',
    },
    currentOrganization: {
      type: String,
      trim: true,
      default: '',
    },
    coverNote: {
      type: String,
      trim: true,
      default: '',
    },
    resumePath: {
      type: String,
      required: [true, 'Resume file is required'],
    },
    resumeOriginalName: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['New', 'Shortlisted', 'Interviewed', 'Hired', 'Rejected'],
      default: 'New',
    },
    adminNotes: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

export default mongoose.models.JobApplication ||
  mongoose.model('JobApplication', jobApplicationSchema);
