const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, 'Company name is required.'],
    trim: true,
    maxlength: [80, 'Company name cannot exceed 80 characters.'],
  },
  role: {
    type: String,
    required: [true, 'Job title is required.'],
    trim: true,
    maxlength: [80, 'Job title cannot exceed 80 characters.'],
  },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  jobType: {
    type: String,
    enum: ['Full-time', 'Internship', 'Part-time', 'Contract'],
    default: 'Full-time',
  },
  status: {
    type: String,
    enum: ['Applied', 'Interview', 'Selected', 'Rejected', 'On Hold'],
    default: 'Applied',
  },
  appliedDate: { type: Date, required: [true, 'Application date is required.'] },
  interviewDate: { type: Date, default: null },
  jobLink: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, maxlength: 1000, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
