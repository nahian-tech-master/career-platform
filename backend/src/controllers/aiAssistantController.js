const User = require('../models/User');
const Job = require('../models/Job');
const geminiService = require('../services/geminiService');

// Analyze job match with Gemini AI
const analyzeJobMatch = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobId, jobDescription } = req.body;

    if (!jobId) {
      return res.status(400).json({ error: 'Job ID is required' });
    }

    // Get user and job data
    const [user, job] = await Promise.all([
      User.findById(userId),
      Job.findById(jobId)
    ]);

    if (!user || !job) {
      return res.status(404).json({ error: 'User or job not found' });
    }

    if (!geminiService.isAvailable()) {
      return res.status(503).json({ 
        error: 'AI service not available',
        message: 'Gemini AI is required for job match analysis'
      });
    }

    // Analyze with Gemini
    const analysis = await geminiService.analyzeJobMatch(
      user.skills || [],
      jobDescription || job.description || '',
      job.requiredSkills || []
    );

    res.json({
      success: true,
      data: {
        jobTitle: job.title,
        company: job.company,
        analysis,
        timestamp: new Date()
      }
    });

  } catch (error) {
    console.error('Job match analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze job match',
      details: error.message 
    });
  }
};

// Get CV improvement suggestions
const getCVImprovement = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetRole } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.cvText) {
      return res.status(400).json({ error: 'No CV text found. Please upload your CV first.' });
    }

    if (!geminiService.isAvailable()) {
      return res.status(503).json({ 
        error: 'AI service not available',
        message: 'Gemini AI is required for CV improvement suggestions'
      });
    }

    // Get CV improvement suggestions
    const suggestions = await geminiService.generateCVImprovement(
      user.cvText,
      targetRole || user.preferredTrack || 'Software Developer'
    );

    res.json({
      success: true,
      data: {
        targetRole: targetRole || user.preferredTrack,
        suggestions,
        timestamp: new Date()
      }
    });

  } catch (error) {
    console.error('CV improvement error:', error);
    res.status(500).json({ 
      error: 'Failed to generate CV improvement suggestions',
      details: error.message 
    });
  }
};

// Generate interview questions
const generateInterviewQuestions = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetRole } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!geminiService.isAvailable()) {
      return res.status(503).json({ 
        error: 'AI service not available',
        message: 'Gemini AI is required for interview question generation'
      });
    }

    // Generate interview questions
    const questions = await geminiService.generateInterviewQuestions(
      targetRole || user.preferredTrack || 'Software Developer',
      user.skills || []
    );

    res.json({
      success: true,
      data: {
        targetRole: targetRole || user.preferredTrack,
        questions,
        timestamp: new Date()
      }
    });

  } catch (error) {
    console.error('Interview questions generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate interview questions',
      details: error.message 
    });
  }
};

// Get AI service status
const getAIStatus = async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        geminiAvailable: geminiService.isAvailable(),
        services: {
          skillExtraction: geminiService.isAvailable(),
          roadmapGeneration: geminiService.isAvailable(),
          careerAdvice: geminiService.isAvailable(),
          jobAnalysis: geminiService.isAvailable(),
          cvImprovement: geminiService.isAvailable(),
          interviewQuestions: geminiService.isAvailable()
        },
        message: geminiService.isAvailable() 
          ? 'All AI services are available'
          : 'AI services not available - check GEMINI_API environment variable'
      }
    });
  } catch (error) {
    console.error('AI status check error:', error);
    res.status(500).json({ 
      error: 'Failed to check AI status',
      details: error.message 
    });
  }
};

module.exports = {
  analyzeJobMatch,
  getCVImprovement,
  generateInterviewQuestions,
  getAIStatus
};
