const express = require('express');
const auth = require('../middlewares/authMiddleware');
const skillExtractionController = require('../controllers/skillExtractionController');

const router = express.Router();

// @route   POST /api/skills/extract-cv
// @desc    Extract skills from uploaded CV
// @access  Private
router.post(
  '/extract-cv',
  auth,
  skillExtractionController.upload.single('cv'),
  skillExtractionController.extractFromCV
);

// @route   POST /api/skills/extract-profile
// @desc    Extract skills from profile text
// @access  Private
router.post('/extract-profile', auth, skillExtractionController.extractFromProfile);

// @route   POST /api/skills/verify
// @desc    Verify and update extracted skills
// @access  Private
router.post('/verify', auth, skillExtractionController.verifySkills);

// @route   GET /api/skills/suggestions
// @desc    Get skill suggestions for a role
// @access  Private
router.get('/suggestions', auth, skillExtractionController.getSkillSuggestions);

module.exports = router;
