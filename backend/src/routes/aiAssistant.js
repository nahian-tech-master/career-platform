const express = require('express');
const auth = require('../middlewares/authMiddleware');
const aiAssistantController = require('../controllers/aiAssistantController');

const router = express.Router();

// @route   POST /api/ai/analyze-job-match
// @desc    Analyze job match using AI
// @access  Private
router.post('/analyze-job-match', auth, aiAssistantController.analyzeJobMatch);

// @route   POST /api/ai/cv-improvement
// @desc    Get CV improvement suggestions
// @access  Private
router.post('/cv-improvement', auth, aiAssistantController.getCVImprovement);

// @route   POST /api/ai/interview-questions
// @desc    Generate interview questions for a role
// @access  Private
router.post('/interview-questions', auth, aiAssistantController.generateInterviewQuestions);

// @route   GET /api/ai/status
// @desc    Get AI service status
// @access  Private
router.get('/status', auth, aiAssistantController.getAIStatus);

module.exports = router;
