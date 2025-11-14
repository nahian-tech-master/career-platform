const express = require('express');
const auth = require('../middlewares/authMiddleware');
const careerBotController = require('../controllers/careerBotController');

const router = express.Router();

// @route   POST /api/career-bot/message
// @desc    Send message to CareerBot
// @access  Private
router.post('/message', auth, careerBotController.sendMessage);

// @route   GET /api/career-bot/sessions
// @desc    Get user's chat sessions
// @access  Private
router.get('/sessions', auth, careerBotController.getChatSessions);

// @route   GET /api/career-bot/sessions/:sessionId
// @desc    Get specific chat session
// @access  Private
router.get('/sessions/:sessionId', auth, careerBotController.getChatSession);

// @route   POST /api/career-bot/sessions
// @desc    Create new chat session
// @access  Private
router.post('/sessions', auth, careerBotController.createChatSession);

// @route   DELETE /api/career-bot/sessions/:sessionId
// @desc    Delete chat session
// @access  Private
router.delete('/sessions/:sessionId', auth, careerBotController.deleteChatSession);

// @route   GET /api/career-bot/help-topics
// @desc    Get available help topics
// @access  Private
router.get('/help-topics', auth, careerBotController.getHelpTopics);

module.exports = router;
