const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  requiredSkills: [{ type: String }],
  recommendedExperience: { type: String, enum: ['Fresher','Junior','Mid','Senior'], default: 'Fresher' },
  jobType: { type: String, enum: ['Internship','Part-time','Full-time','Freelance'], default: 'Internship' },
  description: { type: String },
  url: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', JobSchema);