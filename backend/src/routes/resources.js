const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const {
  listResources, getResource, createResource, updateResource, deleteResource
} = require('../controllers/resourceController');

router.get('/', listResources);
router.get('/:id', getResource);

// Admin
router.post('/', auth, role('admin'), createResource);
router.put('/:id', auth, role('admin'), updateResource);
router.delete('/:id', auth, role('admin'), deleteResource);

module.exports = router;