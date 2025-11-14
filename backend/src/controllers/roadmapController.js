const CareerRoadmap = require('../models/CareerRoadmap');
const User = require('../models/User');
const roadmapGeneratorService = require('../services/roadmapGeneratorService');

// Generate a new career roadmap
const generateRoadmap = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetRole, timeframe, learningHoursPerWeek } = req.body;

    if (!targetRole) {
      return res.status(400).json({ error: 'Target role is required' });
    }

    // Get user profile
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Generate roadmap using service
    const roadmapData = await roadmapGeneratorService.generateRoadmap(
      user,
      targetRole,
      timeframe || '6 months',
      learningHoursPerWeek || 10
    );

    // Save to database
    const roadmap = new CareerRoadmap({
      userId,
      ...roadmapData
    });

    await roadmap.save();

    // Update user's career goals
    user.careerGoals = {
      targetRole,
      timeframe: timeframe || '6 months',
      learningHoursPerWeek: learningHoursPerWeek || 10
    };
    user.updatedAt = new Date();
    await user.save();

    res.json({
      success: true,
      data: roadmap
    });

  } catch (error) {
    console.error('Generate roadmap error:', error);
    res.status(500).json({ 
      error: 'Failed to generate roadmap',
      details: error.message 
    });
  }
};

// Get user's roadmaps
const getUserRoadmaps = async (req, res) => {
  try {
    const userId = req.user.id;

    const roadmaps = await CareerRoadmap.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: roadmaps
    });

  } catch (error) {
    console.error('Get user roadmaps error:', error);
    res.status(500).json({ 
      error: 'Failed to get roadmaps',
      details: error.message 
    });
  }
};

// Get specific roadmap
const getRoadmap = async (req, res) => {
  try {
    const userId = req.user.id;
    const { roadmapId } = req.params;

    const roadmap = await CareerRoadmap.findOne({ 
      _id: roadmapId, 
      userId 
    });

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    res.json({
      success: true,
      data: roadmap
    });

  } catch (error) {
    console.error('Get roadmap error:', error);
    res.status(500).json({ 
      error: 'Failed to get roadmap',
      details: error.message 
    });
  }
};

// Update roadmap progress
const updateProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { roadmapId } = req.params;
    const { phaseIndex, isCompleted } = req.body;

    const roadmap = await CareerRoadmap.findOne({ 
      _id: roadmapId, 
      userId 
    });

    if (!roadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    if (phaseIndex >= 0 && phaseIndex < roadmap.phases.length) {
      roadmap.phases[phaseIndex].isCompleted = isCompleted;
      
      // Update progress summary
      const completedCount = roadmap.phases.filter(phase => phase.isCompleted).length;
      roadmap.progress.completedPhases = completedCount;
      roadmap.progress.lastUpdated = new Date();
      roadmap.updatedAt = new Date();
      
      await roadmap.save();
    }

    res.json({
      success: true,
      data: roadmap
    });

  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ 
      error: 'Failed to update progress',
      details: error.message 
    });
  }
};

// Analyze skill gaps for a job
const analyzeSkillGaps = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobSkills } = req.body;

    if (!Array.isArray(jobSkills)) {
      return res.status(400).json({ error: 'jobSkills must be an array' });
    }

    // Get user skills
    const user = await User.findById(userId);
    const userSkills = user.skills || [];

    // Analyze gaps using service
    const analysis = roadmapGeneratorService.analyzeSkillGaps(userSkills, jobSkills);

    res.json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('Analyze skill gaps error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze skill gaps',
      details: error.message 
    });
  }
};

// Delete roadmap
const deleteRoadmap = async (req, res) => {
  try {
    const userId = req.user.id;
    const { roadmapId } = req.params;

    const result = await CareerRoadmap.deleteOne({ 
      _id: roadmapId, 
      userId 
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }

    res.json({
      success: true,
      message: 'Roadmap deleted successfully'
    });

  } catch (error) {
    console.error('Delete roadmap error:', error);
    res.status(500).json({ 
      error: 'Failed to delete roadmap',
      details: error.message 
    });
  }
};

module.exports = {
  generateRoadmap,
  getUserRoadmaps,
  getRoadmap,
  updateProgress,
  analyzeSkillGaps,
  deleteRoadmap
};
