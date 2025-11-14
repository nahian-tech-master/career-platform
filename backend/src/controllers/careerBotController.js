const ChatSession = require('../models/ChatSession');
const User = require('../models/User');
const careerBotService = require('../services/careerBotService');
const { v4: uuidv4 } = require('uuid');

// Send message to CareerBot
const sendMessage = async (req, res) => {
  try {
    const userId = req.user.id;
    const { message, sessionId } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get user context
    const user = await User.findById(userId);
    const userContext = {
      skills: user.skills || [],
      preferredTrack: user.preferredTrack,
      experienceLevel: user.experienceLevel,
      userName: user.fullName
    };

    // Process message with CareerBot
    const botResponse = await careerBotService.processMessage(userId, message, userContext);

    // Save to database
    let chatSession;
    if (sessionId) {
      chatSession = await ChatSession.findOne({ sessionId, userId });
    }

    if (!chatSession) {
      // Try to find existing session by the bot response sessionId
      chatSession = await ChatSession.findOne({ sessionId: botResponse.sessionId, userId });
      
      if (!chatSession) {
        chatSession = new ChatSession({
          userId,
          sessionId: botResponse.sessionId,
          context: {
            userSkills: userContext.skills,
            targetRole: userContext.preferredTrack,
            experienceLevel: userContext.experienceLevel
          }
        });
      }
    }

    // Add messages
    chatSession.messages.push(
      {
        role: 'user',
        content: message,
        timestamp: new Date()
      },
      {
        role: 'assistant',
        content: botResponse.response,
        timestamp: new Date()
      }
    );

    chatSession.lastActivity = new Date();
    await chatSession.save();

    res.json({
      success: true,
      data: {
        response: botResponse.response,
        sessionId: botResponse.sessionId,
        timestamp: botResponse.timestamp
      }
    });

  } catch (error) {
    console.error('CareerBot message error:', error);
    res.status(500).json({ 
      error: 'Failed to process message',
      details: error.message 
    });
  }
};

// Get chat sessions
const getChatSessions = async (req, res) => {
  try {
    const userId = req.user.id;

    const sessions = await ChatSession.find({ userId, isActive: true })
      .sort({ lastActivity: -1 })
      .limit(10)
      .select('sessionId title lastActivity createdAt messages');

    // Add message count and last message preview
    const sessionsWithPreview = sessions.map(session => ({
      sessionId: session.sessionId,
      title: session.title,
      lastActivity: session.lastActivity,
      createdAt: session.createdAt,
      messageCount: session.messages.length,
      lastMessage: session.messages.length > 0 ? 
        session.messages[session.messages.length - 1].content.slice(0, 100) + '...' : 
        'No messages yet'
    }));

    res.json({
      success: true,
      data: sessionsWithPreview
    });

  } catch (error) {
    console.error('Get chat sessions error:', error);
    res.status(500).json({ 
      error: 'Failed to get chat sessions',
      details: error.message 
    });
  }
};

// Get specific chat session
const getChatSession = async (req, res) => {
  try {
    const userId = req.user.id;
    const { sessionId } = req.params;

    const session = await ChatSession.findOne({ 
      sessionId, 
      userId, 
      isActive: true 
    });

    if (!session) {
      return res.status(404).json({ error: 'Chat session not found' });
    }

    res.json({
      success: true,
      data: session
    });

  } catch (error) {
    console.error('Get chat session error:', error);
    res.status(500).json({ 
      error: 'Failed to get chat session',
      details: error.message 
    });
  }
};

// Create new chat session
const createChatSession = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title } = req.body;

    const user = await User.findById(userId);
    const sessionId = `${userId}_${uuidv4().slice(0, 8)}`;

    const chatSession = new ChatSession({
      userId,
      sessionId,
      title: title || 'Career Chat',
      context: {
        userSkills: user.skills || [],
        targetRole: user.preferredTrack,
        experienceLevel: user.experienceLevel
      }
    });

    await chatSession.save();

    res.json({
      success: true,
      data: {
        sessionId: chatSession.sessionId,
        title: chatSession.title,
        createdAt: chatSession.createdAt
      }
    });

  } catch (error) {
    console.error('Create chat session error:', error);
    res.status(500).json({ 
      error: 'Failed to create chat session',
      details: error.message 
    });
  }
};

// Delete chat session
const deleteChatSession = async (req, res) => {
  try {
    const userId = req.user.id;
    const { sessionId } = req.params;

    const result = await ChatSession.updateOne(
      { sessionId, userId },
      { isActive: false }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Chat session not found' });
    }

    // Also clear from service memory
    careerBotService.clearSession && careerBotService.clearSession(sessionId);

    res.json({
      success: true,
      message: 'Chat session deleted successfully'
    });

  } catch (error) {
    console.error('Delete chat session error:', error);
    res.status(500).json({ 
      error: 'Failed to delete chat session',
      details: error.message 
    });
  }
};

// Get quick help topics
const getHelpTopics = async (req, res) => {
  try {
    const helpTopics = [
      {
        id: 'career_guidance',
        title: 'Career Guidance',
        description: 'Find the right career path based on your skills',
        sampleQuestions: [
          'What career path suits my skills?',
          'Which roles should I consider?',
          'How do I choose between frontend and backend?'
        ]
      },
      {
        id: 'skill_development',
        title: 'Skill Development',
        description: 'Learn what skills to develop for your career goals',
        sampleQuestions: [
          'What skills should I learn next?',
          'How can I improve my programming skills?',
          'What technologies are in demand?'
        ]
      },
      {
        id: 'interview_prep',
        title: 'Interview Preparation',
        description: 'Get ready for job interviews with tips and strategies',
        sampleQuestions: [
          'How should I prepare for technical interviews?',
          'What are common interview questions?',
          'How do I explain my projects in interviews?'
        ]
      },
      {
        id: 'learning_resources',
        title: 'Learning Resources',
        description: 'Discover the best platforms and courses for learning',
        sampleQuestions: [
          'Where can I learn programming for free?',
          'What are the best coding practice platforms?',
          'Which online courses do you recommend?'
        ]
      },
      {
        id: 'salary_insights',
        title: 'Salary & Market Info',
        description: 'Understand salary ranges and market trends',
        sampleQuestions: [
          'What is the salary range for developers?',
          'How can I negotiate a better salary?',
          'Which skills pay the most?'
        ]
      }
    ];

    res.json({
      success: true,
      data: helpTopics
    });

  } catch (error) {
    console.error('Get help topics error:', error);
    res.status(500).json({ 
      error: 'Failed to get help topics',
      details: error.message 
    });
  }
};

module.exports = {
  sendMessage,
  getChatSessions,
  getChatSession,
  createChatSession,
  deleteChatSession,
  getHelpTopics
};
