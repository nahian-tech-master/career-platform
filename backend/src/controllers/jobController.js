const Job = require('../models/Job');

/**
 * GET /api/jobs
 * optional query: title, location, jobType, skill
 */
exports.listJobs = async (req, res) => {
  try {
    const { title, location, jobType, skill } = req.query;
    const q = {};
    if (title) q.title = new RegExp(title, 'i');
    if (location) q.location = new RegExp(location, 'i');
    if (jobType) q.jobType = jobType;
    if (skill) q.requiredSkills = { $in: [ new RegExp(skill, 'i') ] };

    const jobs = await Job.find(q).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Admin: create
exports.createJob = async (req, res) => {
  try {
    const payload = req.body;
    const job = new Job(payload);
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Admin: update
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    res.json(job);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Admin: delete
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    res.json({ msg: 'Job deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};