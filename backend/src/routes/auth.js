const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');

/**
 * POST /api/auth/register
 * body: { fullName, email, password, education, department, experienceLevel, preferredTrack }
 */
router.post('/register', [
  body('fullName').notEmpty().withMessage('fullName required'),
  body('email').isEmail().withMessage('valid email required'),
  body('password').isLength({ min: 6 }).withMessage('password min 6 chars')
], register);

/**
 * POST /api/auth/login
 * body: { email, password }
 */
router.post('/login', [
  body('email').isEmail().withMessage('valid email required'),
  body('password').notEmpty().withMessage('password required')
], login);

module.exports = router;