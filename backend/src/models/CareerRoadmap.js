const mongoose = require('mongoose');

const RoadmapPhaseSchema = new mongoose.Schema({
  phase: { type: String, required: true }, // e.g., "Month 1-2", "Week 1-4"
  title: { type: String, required: true },
  description: { type: String },
  topics: [{ type: String }],
  projects: [{
    title: String,
    description: String,
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] }
  }],
  resources: [{
    title: String,
    url: String,
    type: { type: String, enum: ['Course', 'Tutorial', 'Documentation', 'Practice'] }
  }],
  estimatedHours: { type: Number },
  isCompleted: { type: Boolean, default: false }
}, { _id: false });

const CareerRoadmapSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetRole: { type: String, required: true },
  currentSkills: [{ type: String }],
  targetSkills: [{ type: String }],
  timeframe: { type: String }, // e.g., "3 months", "6 months"
  learningHoursPerWeek: { type: Number, default: 10 },
  phases: [RoadmapPhaseSchema],
  generatedBy: { type: String, enum: ['AI', 'Template', 'Custom'], default: 'Template' },
  progress: {
    completedPhases: { type: Number, default: 0 },
    totalPhases: { type: Number, default: 0 },
    lastUpdated: { type: Date, default: Date.now }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Index for efficient querying
CareerRoadmapSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('CareerRoadmap', CareerRoadmapSchema);
