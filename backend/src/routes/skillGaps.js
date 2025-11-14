const express = require('express');
const auth = require('../middlewares/authMiddleware');
const skillGapController = require('../controllers/skillGapController');

const router = express.Router();

// @route   POST /api/skill-gaps/analyze-job
// @desc    Analyze skill gaps for a specific job
// @access  Private
router.post('/analyze-job', auth, skillGapController.analyzeJobSkillGaps);

// @route   POST /api/skill-gaps/compare-jobs
// @desc    Compare skill gaps across multiple jobs
// @access  Private
router.post('/compare-jobs', auth, skillGapController.compareMultipleJobs);

// @route   GET /api/skill-gaps/recommendations
// @desc    Get skill gap analysis with job recommendations
// @access  Private
router.get('/recommendations', auth, skillGapController.getSkillGapRecommendations);

// @route   POST /api/skill-gaps/learning-resources
// @desc    Get detailed learning resources for specific skills
// @access  Private
router.post('/learning-resources', auth, skillGapController.getLearningResources);

// @route   POST /api/skill-gaps/learning-plan
// @desc    Generate personalized learning plan based on career goals
// @access  Private
router.post('/learning-plan', auth, skillGapController.generateLearningPlan);

module.exports = router;
