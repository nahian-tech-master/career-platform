/**
 * computeMatch(user, job)
 * returns { score: 0-100, matchedSkills: [], missingSkills: [], reasons: [] }
 */
function computeMatch(user, job) {
  const userSkills = (user.skills || []).map(s => s.toLowerCase());
  const jobSkills = (job.requiredSkills || []).map(s => s.toLowerCase());

  const matchedSkills = jobSkills.filter(s => userSkills.includes(s));
  const missingSkills = jobSkills.filter(s => !userSkills.includes(s));

  // skill overlap score: matched / total
  const skillScore = jobSkills.length ? (matchedSkills.length / jobSkills.length) : 0;

  // experience alignment: 1 if equal or user higher than recommended else 0.8 if slightly below, else 0.6
  const expRank = { 'Fresher': 0, 'Junior': 1, 'Mid': 2, 'Senior': 3 };
  const userExp = expRank[user.experienceLevel] || 0;
  const jobExp = expRank[job.recommendedExperience] || 0;
  let expScore = 1;
  if (userExp < jobExp) {
    const diff = jobExp - userExp;
    expScore = diff === 1 ? 0.85 : 0.7;
  }

  // simple final score (0-100)
  const score = Math.round(((skillScore * 0.8) + (expScore * 0.2)) * 100);

  const reasons = [];
  if (matchedSkills.length) reasons.push(`Matches: ${matchedSkills.join(', ')}`);
  if (missingSkills.length) reasons.push(`Missing: ${missingSkills.join(', ')}`);
  if (user.experienceLevel !== job.recommendedExperience)
    reasons.push(`Experience recommended: ${job.recommendedExperience}`);

  return { score, matchedSkills, missingSkills, reasons };
}

module.exports = { computeMatch };