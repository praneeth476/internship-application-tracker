import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required.'],
      trim: true
    },
    jobRole: {
      type: String,
      required: [true, 'Job role is required.'],
      trim: true
    },
    applicationDate: {
      type: Date,
      required: [true, 'Application date is required.']
    },
    jobLink: {
      type: String,
      trim: true,
      default: ''
    },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
      default: 'Applied'
    }
  },
  {
    timestamps: true
  }
);

const Application = mongoose.model('Application', applicationSchema);

export default Application;