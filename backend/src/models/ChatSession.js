const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'assistant'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  metadata: {
    tokens: Number,
    model: String,
    processingTime: Number
  }
}, { _id: false });

const ChatSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sessionId: { type: String, required: true, unique: true },
  title: { type: String, default: 'Career Chat' },
  messages: [MessageSchema],
  context: {
    userSkills: [String],
    targetRole: String,
    experienceLevel: String,
    lastJobQuery: String
  },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  lastActivity: { type: Date, default: Date.now }
});

// Index for efficient querying
ChatSessionSchema.index({ userId: 1, createdAt: -1 });
ChatSessionSchema.index({ sessionId: 1 });

module.exports = mongoose.model('ChatSession', ChatSessionSchema);
