const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { getMyProfile, updateProfile, updateSkills, saveCvText } = require('../controllers/profileController');

router.get('/me', auth, getMyProfile);
router.put('/me', auth, updateProfile);
router.post('/me/skills', auth, updateSkills);
router.post('/me/cv', auth, saveCvText);

module.exports = router;