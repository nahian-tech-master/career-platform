const Resource = require('../models/Resource');

exports.listResources = async (req, res) => {
  try {
    const { skill, platform, cost } = req.query;
    const q = {};
    if (skill) q.relatedSkills = { $in: [ new RegExp(skill, 'i') ] };
    if (platform) q.platform = new RegExp(platform, 'i');
    if (cost) q.cost = cost;

    const resources = await Resource.find(q).sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getResource = async (req, res) => {
  try {
    const r = await Resource.findById(req.params.id);
    if (!r) return res.status(404).json({ msg: 'Resource not found' });
    res.json(r);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.createResource = async (req, res) => {
  try {
    const r = new Resource(req.body);
    await r.save();
    res.status(201).json(r);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.updateResource = async (req, res) => {
  try {
    const r = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!r) return res.status(404).json({ msg: 'Resource not found' });
    res.json(r);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const r = await Resource.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ msg: 'Resource not found' });
    res.json({ msg: 'Resource deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};