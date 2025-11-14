const express = require('express');
const auth = require('../middlewares/authMiddleware');
const roadmapController = require('../controllers/roadmapController');

const router = express.Router();

// @route   POST /api/roadmap/generate
// @desc    Generate a new career roadmap
// @access  Private
router.post('/generate', auth, roadmapController.generateRoadmap);

// @route   GET /api/roadmap
// @desc    Get user's roadmaps
// @access  Private
router.get('/', auth, roadmapController.getUserRoadmaps);

// @route   GET /api/roadmap/:roadmapId
// @desc    Get specific roadmap
// @access  Private
router.get('/:roadmapId', auth, roadmapController.getRoadmap);

// @route   PUT /api/roadmap/:roadmapId/progress
// @desc    Update roadmap progress
// @access  Private
router.put('/:roadmapId/progress', auth, roadmapController.updateProgress);

// @route   POST /api/roadmap/analyze-gaps
// @desc    Analyze skill gaps for a job
// @access  Private
router.post('/analyze-gaps', auth, roadmapController.analyzeSkillGaps);

// @route   DELETE /api/roadmap/:roadmapId
// @desc    Delete roadmap
// @access  Private
router.delete('/:roadmapId', auth, roadmapController.deleteRoadmap);

module.exports = router;
