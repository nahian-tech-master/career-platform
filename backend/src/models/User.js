const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  link: String
}, { _id: false });

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  education: { type: String },
  department: { type: String },
  experienceLevel: { type: String, enum: ['Fresher','Junior','Mid','Senior'], default: 'Fresher' },
  preferredTrack: { type: String }, // e.g. Web Development
  skills: [{ type: String }],
  projects: [ProjectSchema],
  cvText: { type: String },
  role: { type: String, enum: ['user','admin'], default: 'user' },
  
  // Enhanced profile fields for Part 2
  extractedSkills: [{
    skill: String,
    confidence: Number,
    source: { type: String, enum: ['CV', 'Profile', 'Manual'], default: 'Manual' },
    verified: { type: Boolean, default: false }
  }],
  careerGoals: {
    targetRole: String,
    targetCompanies: [String],
    timeframe: String,
    learningHoursPerWeek: { type: Number, default: 10 }
  },
  cvFileData: {
    filename: String,
    uploadDate: Date,
    extractionStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' }
  },
  preferences: {
    aiAssistance: { type: Boolean, default: true },
    notifications: { type: Boolean, default: true },
    dataSharing: { type: Boolean, default: false }
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);