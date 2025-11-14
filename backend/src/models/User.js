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
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);