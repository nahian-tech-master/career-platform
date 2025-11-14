const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const { recommendJobsForUser, recommendResourcesForUser } = require('../controllers/recommendController');

router.get('/jobs', auth, recommendJobsForUser);
router.get('/resources', auth, recommendResourcesForUser);

module.exports = router;