const mongoose = require('mongoose');

const ExtractedSkillSchema = new mongoose.Schema({
  skill: { type: String, required: true },
  confidence: { type: Number, min: 0, max: 1 }, // 0-1 confidence score
  category: { type: String }, // e.g., "Programming Language", "Framework", "Tool"
  source: { type: String, enum: ['CV', 'Profile', 'Manual'], default: 'CV' }
}, { _id: false });

const SkillExtractionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  extractedSkills: [ExtractedSkillSchema],
  extractedRoles: [{ 
    role: String,
    confidence: Number,
    keywords: [String]
  }],
  rawText: { type: String }, // Original CV/profile text
  extractionMethod: { type: String, enum: ['NLP', 'AI', 'Keyword'], required: true },
  extractionDate: { type: Date, default: Date.now },
  isVerified: { type: Boolean, default: false }, // User confirmed the extraction
  metadata: {
    textLength: Number,
    processingTime: Number, // in milliseconds
    apiUsed: String // e.g., "OpenAI", "Natural", "Custom"
  }
});

module.exports = mongoose.model('SkillExtraction', SkillExtractionSchema);
