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
  department: { type: String },
  experienceLevel: { type: String, enum: ['Fresher','Junior','Mid','Senior'], default: 'Fresher' },
  preferredTrack: { type: String }, // e.g. Web Development
  skills: [{ type: String }],
  cvText: { type: String },
  role: { type: String, enum: ['user','admin'], default: 'user' },
  
  // Part 2 Enhanced Features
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
  
  // Additional CV-specific fields
  phone: String,
  location: String,
  linkedIn: String,
  github: String,
  portfolio: String,
  
  experience: [{
    title: String,
    company: String,
    startDate: String,
    endDate: String,
    description: String,
    technologies: [String]
  }],
  
  // education can be simple string (for registration) or detailed array (for CV)
  education: mongoose.Schema.Types.Mixed,
  
  // Detailed education for CV (optional)
  educationDetails: [{
    degree: String,
    institution: String,
    field: String,
    graduationYear: String,
    gpa: String
  }],
  
  projects: [{
    title: String,
    description: String,
    technologies: [String],
    url: String,
    startDate: String,
    endDate: String
  }],
  
  languages: [String],
  
  // CV preferences
  cvPreferences: {
    template: { type: String, default: 'modern' },
    includePhoto: { type: Boolean, default: false },
    colorScheme: { type: String, default: 'blue' }
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);