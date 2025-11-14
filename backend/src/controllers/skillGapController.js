const skillGapAnalysisService = require('../services/skillGapAnalysisService');
const Job = require('../models/Job');
const User = require('../models/User');

/**
 * Analyze skill gaps for a specific job
 * POST /api/skill-gaps/analyze-job
 */
const analyzeJobSkillGaps = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({
        success: false,
        error: 'Job ID is required'
      });
    }

    // Get user and job data
    const user = await User.findById(userId);
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found'
      });
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Perform skill gap analysis
    const analysis = await skillGapAnalysisService.analyzeJobSkillGaps(user, job);

    res.json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('Job skill gap analysis error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze job skill gaps',
      details: error.message
    });
  }
};

/**
 * Compare skill gaps across multiple jobs
 * POST /api/skill-gaps/compare-jobs
 */
const compareMultipleJobs = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobIds } = req.body;

    if (!jobIds || !Array.isArray(jobIds) || jobIds.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Job IDs array is required'
      });
    }

    if (jobIds.length > 10) {
      return res.status(400).json({
        success: false,
        error: 'Maximum 10 jobs can be compared at once'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Analyze multiple jobs
    const comparisons = await skillGapAnalysisService.analyzeMultipleJobs(user, jobIds);

    res.json({
      success: true,
      data: {
        comparisons,
        summary: {
          totalJobsAnalyzed: comparisons.length,
          bestMatch: comparisons[0] || null,
          averageMatchPercentage: comparisons.length > 0 
            ? Math.round(comparisons.reduce((sum, comp) => sum + comp.skillAnalysis.matchPercentage, 0) / comparisons.length)
            : 0
        }
      }
    });

  } catch (error) {
    console.error('Multiple job comparison error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to compare jobs',
      details: error.message
    });
  }
};

/**
 * Get skill gap analysis with job recommendations
 * GET /api/skill-gaps/recommendations
 */
const getSkillGapRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;
    const { matchThreshold = 50 } = req.query;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Get all jobs and analyze skill gaps
    const jobs = await Job.find({});
    const analyses = [];

    for (const job of jobs) {
      try {
        const analysis = await skillGapAnalysisService.analyzeJobSkillGaps(user, job);
        if (analysis.skillAnalysis.matchPercentage >= matchThreshold) {
          analyses.push(analysis);
        }
      } catch (error) {
        console.error(`Error analyzing job ${job._id}:`, error);
        // Continue with other jobs
      }
    }

    // Sort by match percentage
    analyses.sort((a, b) => b.skillAnalysis.matchPercentage - a.skillAnalysis.matchPercentage);

    // Group by skill strength
    const groupedResults = {
      strongMatches: analyses.filter(a => a.skillAnalysis.matchPercentage >= 80),
      goodMatches: analyses.filter(a => a.skillAnalysis.matchPercentage >= 60 && a.skillAnalysis.matchPercentage < 80),
      fairMatches: analyses.filter(a => a.skillAnalysis.matchPercentage >= 40 && a.skillAnalysis.matchPercentage < 60),
      needsImprovement: analyses.filter(a => a.skillAnalysis.matchPercentage < 40)
    };

    // Get overall skill recommendations
    const allMissingSkills = [...new Set(analyses.flatMap(a => a.skillAnalysis.missingSkills))];
    const topMissingSkills = this.getTopMissingSkills(analyses, 10);

    res.json({
      success: true,
      data: {
        totalJobsAnalyzed: jobs.length,
        matchingJobs: analyses.length,
        groupedResults,
        skillInsights: {
          topMissingSkills,
          allMissingSkills,
          recommendedLearningPath: topMissingSkills.slice(0, 5)
        }
      }
    });

  } catch (error) {
    console.error('Skill gap recommendations error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get skill gap recommendations',
      details: error.message
    });
  }
};

/**
 * Get detailed learning resources for specific skills
 * POST /api/skill-gaps/learning-resources
 */
const getLearningResources = async (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Skills array is required'
      });
    }

    const resourceRecommendations = await skillGapAnalysisService.getResourceRecommendations(skills);

    res.json({
      success: true,
      data: {
        skills,
        resourceRecommendations,
        totalResources: resourceRecommendations.reduce((total, rec) => 
          total + rec.resources.length + rec.fallbackResources.length, 0
        )
      }
    });

  } catch (error) {
    console.error('Learning resources error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get learning resources',
      details: error.message
    });
  }
};

/**
 * Generate personalized learning plan based on career goals
 * POST /api/skill-gaps/learning-plan
 */
const generateLearningPlan = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetRole, timeCommitment = 10 } = req.body;

    if (!targetRole) {
      return res.status(400).json({
        success: false,
        error: 'Target role is required'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Find jobs matching the target role
    const targetJobs = await Job.find({
      title: { $regex: targetRole, $options: 'i' }
    }).limit(5);

    if (targetJobs.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No jobs found for the specified role'
      });
    }

    // Analyze skill gaps for target role jobs
    const analyses = [];
    for (const job of targetJobs) {
      const analysis = await skillGapAnalysisService.analyzeJobSkillGaps(user, job);
      analyses.push(analysis);
    }

    // Aggregate missing skills across all target jobs
    const skillFrequency = {};
    analyses.forEach(analysis => {
      analysis.skillAnalysis.missingSkills.forEach(skill => {
        skillFrequency[skill] = (skillFrequency[skill] || 0) + 1;
      });
    });

    // Sort skills by frequency (most commonly required)
    const prioritizedSkills = Object.entries(skillFrequency)
      .sort(([,a], [,b]) => b - a)
      .map(([skill, frequency]) => ({
        skill,
        frequency,
        priority: frequency >= 3 ? 'High' : frequency >= 2 ? 'Medium' : 'Low'
      }));

    // Generate learning plan
    const learningPlan = skillGapAnalysisService.generateLearningPlan(
      prioritizedSkills.map(s => s.skill), 
      targetJobs[0]
    );

    // Calculate timeline based on time commitment
    let totalWeeks = 0;
    const phaseBreakdown = [];
    let currentPhaseHours = 0;
    let currentPhaseSkills = [];

    learningPlan.forEach(skillPlan => {
      if (currentPhaseHours + skillPlan.estimatedHours > timeCommitment * 4) {
        // Start new phase
        if (currentPhaseSkills.length > 0) {
          phaseBreakdown.push({
            phase: phaseBreakdown.length + 1,
            skills: [...currentPhaseSkills],
            estimatedHours: currentPhaseHours,
            weeks: Math.ceil(currentPhaseHours / timeCommitment)
          });
          totalWeeks += Math.ceil(currentPhaseHours / timeCommitment);
        }
        currentPhaseSkills = [skillPlan];
        currentPhaseHours = skillPlan.estimatedHours;
      } else {
        currentPhaseSkills.push(skillPlan);
        currentPhaseHours += skillPlan.estimatedHours;
      }
    });

    // Add final phase
    if (currentPhaseSkills.length > 0) {
      phaseBreakdown.push({
        phase: phaseBreakdown.length + 1,
        skills: [...currentPhaseSkills],
        estimatedHours: currentPhaseHours,
        weeks: Math.ceil(currentPhaseHours / timeCommitment)
      });
      totalWeeks += Math.ceil(currentPhaseHours / timeCommitment);
    }

    res.json({
      success: true,
      data: {
        targetRole,
        timeCommitment,
        skillAnalysis: {
          totalJobsAnalyzed: targetJobs.length,
          prioritizedSkills,
          averageMatchPercentage: analyses.reduce((sum, a) => sum + a.skillAnalysis.matchPercentage, 0) / analyses.length
        },
        learningPlan: {
          totalSkills: learningPlan.length,
          totalHours: learningPlan.reduce((sum, s) => sum + s.estimatedHours, 0),
          totalWeeks,
          phases: phaseBreakdown
        },
        timeline: {
          estimatedCompletion: `${totalWeeks} weeks`,
          recommendedPace: `${timeCommitment} hours/week`,
          milestones: phaseBreakdown.map(phase => `Phase ${phase.phase}: ${phase.skills.map(s => s.skill).join(', ')}`)
        }
      }
    });

  } catch (error) {
    console.error('Learning plan generation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate learning plan',
      details: error.message
    });
  }
};

/**
 * Helper function to get top missing skills across analyses
 */
function getTopMissingSkills(analyses, limit = 10) {
  const skillFrequency = {};
  
  analyses.forEach(analysis => {
    analysis.skillAnalysis.missingSkills.forEach(skill => {
      skillFrequency[skill] = (skillFrequency[skill] || 0) + 1;
    });
  });

  return Object.entries(skillFrequency)
    .sort(([,a], [,b]) => b - a)
    .slice(0, limit)
    .map(([skill, frequency]) => ({
      skill,
      frequency,
      percentage: Math.round((frequency / analyses.length) * 100)
    }));
}

module.exports = {
  analyzeJobSkillGaps,
  compareMultipleJobs,
  getSkillGapRecommendations,
  getLearningResources,
  generateLearningPlan
};
