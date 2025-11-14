const Job = require('../models/Job');
const Resource = require('../models/Resource');

/**
 * computeMatch(user, job)
 * returns { score: 0-100, matchedSkills: [], missingSkills: [], reasons: [] }
 */
function computeMatch(user, job) {
  const userSkills = (user.skills || []).map(s => s.toLowerCase());
  const jobSkills = (job.requiredSkills || []).map(s => s.toLowerCase());

  const matchedSkills = jobSkills.filter(s => userSkills.includes(s));
  const missingSkills = jobSkills.filter(s => !userSkills.includes(s));

  const skillScore = jobSkills.length ? (matchedSkills.length / jobSkills.length) : 0;

  const expRank = { 'Fresher': 0, 'Junior': 1, 'Mid': 2, 'Senior': 3 };
  const userExp = expRank[user.experienceLevel] || 0;
  const jobExp = expRank[job.recommendedExperience] || 0;
  let expScore = 1;
  if (userExp < jobExp) {
    const diff = jobExp - userExp;
    expScore = diff === 1 ? 0.85 : 0.7;
  }

  const score = Math.round(((skillScore * 0.8) + (expScore * 0.2)) * 100);

  const reasons = [];
  if (matchedSkills.length) reasons.push(`Matches: ${matchedSkills.join(', ')}`);
  if (missingSkills.length) reasons.push(`Missing: ${missingSkills.join(', ')}`);
  if (user.experienceLevel !== job.recommendedExperience) reasons.push(`Experience recommended: ${job.recommendedExperience}`);

  return { score, matchedSkills, missingSkills, reasons };
}

exports.recommendJobsForUser = async (req, res) => {
  try {
    const user = req.user;
    const jobs = await Job.find({});
    const results = jobs.map(job => {
      const match = computeMatch(user, job);
      return { job, match };
    }).sort((a,b) => b.match.score - a.match.score);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};

exports.recommendResourcesForUser = async (req, res) => {
  try {
    const userSkills = (req.user && req.user.skills) || [];
    if (!userSkills.length) return res.json([]);
    // find resources where relatedSkills intersects userSkills
    const resources = await Resource.find({ relatedSkills: { $in: userSkills } });
    res.json(resources);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};