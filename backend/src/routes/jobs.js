const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const {
  listJobs, getJob, createJob, updateJob, deleteJob
} = require('../controllers/jobController');

// Public - list and get
router.get('/', listJobs);
router.get('/:id', getJob);

// Admin - create/update/delete (requires auth + admin role)
router.post('/', auth, role('admin'), createJob);
router.put('/:id', auth, role('admin'), updateJob);
router.delete('/:id', auth, role('admin'), deleteJob);

module.exports = router;