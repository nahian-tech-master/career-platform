const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  platform: { type: String },
  url: { type: String },
  relatedSkills: [{ type: String }],
  cost: { type: String, enum: ['Free','Paid'], default: 'Free' },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resource', ResourceSchema);