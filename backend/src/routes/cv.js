const express = require('express');
const auth = require('../middlewares/authMiddleware');
const cvController = require('../controllers/cvController');

const router = express.Router();

// @route   GET /api/cv/preview
// @desc    Get CV preview data
// @access  Private
router.get('/preview', auth, cvController.getCVPreview);

// @route   POST /api/cv/download
// @desc    Generate and download CV as PDF
// @access  Private
router.post('/download', auth, cvController.downloadCV);

// @route   POST /api/cv/html-preview
// @desc    Get CV HTML for preview
// @access  Private
router.post('/html-preview', auth, cvController.getCVHTML);

// @route   POST /api/cv/suggestions
// @desc    Get CV improvement suggestions
// @access  Private
router.post('/suggestions', auth, cvController.getCVSuggestions);

// @route   PUT /api/cv/update-profile
// @desc    Update user profile data
// @access  Private
router.put('/update-profile', auth, cvController.updateProfile);

// @route   GET /api/cv/templates
// @desc    Get available CV templates
// @access  Private
router.get('/templates', auth, cvController.getTemplates);

// @route   POST /api/cv/linkedin-suggestions
// @desc    Generate LinkedIn profile suggestions
// @access  Private
router.post('/linkedin-suggestions', auth, cvController.getLinkedInSuggestions);

module.exports = router;
