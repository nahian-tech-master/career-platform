const { v4: uuidv4 } = require('uuid');
const geminiService = require('./geminiService');

class CareerBotService {
  constructor() {
    this.knowledgeBase = this.initializeKnowledgeBase();
    this.conversationContext = new Map();
  }

  initializeKnowledgeBase() {
    return {
      roles: {
        'frontend developer': {
          skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular'],
          career_path: 'Start with HTML/CSS, learn JavaScript, then move to frameworks like React',
          salary_range: '$45,000 - $120,000 depending on experience and location',
          companies: ['Google', 'Facebook', 'Netflix', 'Airbnb', 'Spotify']
        },
        'backend developer': {
          skills: ['Python', 'Node.js', 'Java', 'SQL', 'APIs', 'Databases'],
          career_path: 'Learn a server-side language, understand databases, master API development',
          salary_range: '$50,000 - $130,000 depending on experience and location',
          companies: ['Amazon', 'Microsoft', 'Google', 'Netflix', 'Uber']
        },
        'data scientist': {
          skills: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'Pandas'],
          career_path: 'Master statistics and Python, learn ML algorithms, practice with real datasets',
          salary_range: '$70,000 - $150,000 depending on experience and location',
          companies: ['Google', 'Facebook', 'Netflix', 'Spotify', 'LinkedIn']
        }
      },

      advice: {
        'getting started': [
          'Focus on building a strong foundation in programming fundamentals',
          'Create projects to showcase your skills in a portfolio',
          'Practice coding regularly and learn from others\' code'
        ],
        'interview preparation': [
          'Practice coding problems on platforms like LeetCode',
          'Prepare to explain your projects and technical decisions',
          'Research the company and understand their technology stack'
        ],
        'skill development': [
          'Set aside regular time for learning new technologies',
          'Build increasingly complex projects to challenge yourself',
          'Follow industry blogs and stay updated with trends'
        ]
      },

      resources: {
        'free_learning': [
          'FreeCodeCamp - Comprehensive web development curriculum',
          'Coursera - University courses with financial aid options',
          'YouTube - Countless tutorials and tech talks',
          'MDN Web Docs - Best resource for web technologies'
        ],
        'practice_platforms': [
          'LeetCode - Coding interview preparation',
          'HackerRank - Programming challenges',
          'Kaggle - Data science competitions',
          'GitHub - Open source contribution'
        ]
      }
    };
  }

  async processMessage(userId, message, userContext = {}) {
    const sessionId = this.getOrCreateSession(userId);
    const context = this.conversationContext.get(sessionId) || {};
    
    const enhancedContext = {
      ...context,
      userSkills: userContext.skills || [],
      userRole: userContext.preferredTrack || '',
      experienceLevel: userContext.experienceLevel || 'Fresher'
    };

    const response = await this.generateResponse(message, enhancedContext);
    
    this.updateConversationHistory(sessionId, message, response, enhancedContext);
    
    return {
      response,
      sessionId,
      timestamp: new Date(),
      context: enhancedContext
    };
  }

  getOrCreateSession(userId) {
    const existingSessions = Array.from(this.conversationContext.keys())
      .filter(key => key.startsWith(userId));
    
    if (existingSessions.length > 0) {
      return existingSessions[0];
    }
    
    const sessionId = `${userId}_${uuidv4().slice(0, 8)}`;
    this.conversationContext.set(sessionId, {
      userId,
      messages: [],
      createdAt: new Date()
    });
    
    return sessionId;
  }

  async generateResponse(message, context) {
    // Try Gemini AI first for more natural responses
    if (geminiService.isAvailable()) {
      try {
        const geminiResponse = await geminiService.generateCareerAdvice(context, message);
        return geminiResponse;
      } catch (error) {
        console.log('Gemini response failed, using fallback logic:', error.message);
      }
    }

    // Fallback to rule-based responses
    const lowerMessage = message.toLowerCase();
    const intent = this.detectIntent(lowerMessage);
    
    switch (intent) {
      case 'role_inquiry':
        return this.handleRoleInquiry(lowerMessage, context);
      case 'skill_recommendation':
        return this.handleSkillRecommendation(lowerMessage, context);
      case 'career_advice':
        return this.handleCareerAdvice(lowerMessage, context);
      case 'interview_help':
        return this.handleInterviewHelp(lowerMessage, context);
      case 'learning_resources':
        return this.handleLearningResources(lowerMessage, context);
      case 'salary_inquiry':
        return this.handleSalaryInquiry(lowerMessage, context);
      case 'greeting':
        return this.handleGreeting(context);
      default:
        return this.handleGeneral(message, context);
    }
  }

  detectIntent(message) {
    const intents = {
      greeting: ['hello', 'hi', 'hey', 'good morning'],
      role_inquiry: ['what role', 'which job', 'career path', 'roles fit'],
      skill_recommendation: ['what skills', 'learn next', 'improve skills'],
      career_advice: ['career advice', 'how to grow', 'career tips'],
      interview_help: ['interview', 'interview tips', 'interview prep'],
      learning_resources: ['learn', 'course', 'tutorial', 'resource'],
      salary_inquiry: ['salary', 'pay', 'earn', 'income']
    };

    for (const [intent, keywords] of Object.entries(intents)) {
      if (keywords.some(keyword => message.includes(keyword))) {
        return intent;
      }
    }

    return 'general';
  }

  handleRoleInquiry(message, context) {
    const userSkills = context.userSkills || [];
    
    if (userSkills.length === 0) {
      return "I'd love to help you find the right role! Could you tell me what skills you have or are interested in learning?";
    }

    const roleMatches = this.findMatchingRoles(userSkills);
    
    if (roleMatches.length === 0) {
      return `Based on your skills (${userSkills.join(', ')}), here are some roles to consider:

**Frontend Developer** - If you enjoy creating user interfaces
**Backend Developer** - If you prefer working with servers and databases
**Full-Stack Developer** - If you want to work on both frontend and backend

Would you like me to elaborate on any of these roles?`;
    }

    let response = "Based on your skills, here are some great career paths:\n\n";
    
    roleMatches.forEach((role, index) => {
      response += `**${index + 1}. ${role.name}**\n`;
      response += `Match: ${role.matchPercentage}%\n`;
      response += `You already know: ${role.matchingSkills.join(', ')}\n`;
      if (role.missingSkills.length > 0) {
        response += `Consider learning: ${role.missingSkills.slice(0, 3).join(', ')}\n`;
      }
      response += `\n`;
    });

    return response;
  }

  findMatchingRoles(userSkills) {
    const matches = [];
    const userSkillsLower = userSkills.map(s => s.toLowerCase());

    Object.entries(this.knowledgeBase.roles).forEach(([roleName, roleData]) => {
      const roleSkills = roleData.skills.map(s => s.toLowerCase());
      const matchingSkills = userSkillsLower.filter(skill => 
        roleSkills.some(roleSkill => 
          roleSkill.includes(skill) || skill.includes(roleSkill)
        )
      );
      
      if (matchingSkills.length > 0) {
        const matchPercentage = Math.round((matchingSkills.length / roleSkills.length) * 100);
        const missingSkills = roleSkills.filter(skill => 
          !userSkillsLower.some(userSkill => 
            skill.includes(userSkill) || userSkill.includes(skill)
          )
        );

        matches.push({
          name: roleName.split(' ').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' '),
          matchPercentage,
          matchingSkills,
          missingSkills: missingSkills.slice(0, 5)
        });
      }
    });

    return matches.sort((a, b) => b.matchPercentage - a.matchPercentage);
  }

  handleSkillRecommendation(message, context) {
    const userRole = context.userRole?.toLowerCase() || '';
    const experienceLevel = context.experienceLevel || 'Fresher';

    let response = "Here are my skill recommendations:\n\n";

    if (userRole && this.knowledgeBase.roles[userRole]) {
      const roleData = this.knowledgeBase.roles[userRole];
      response += `**For ${userRole.charAt(0).toUpperCase() + userRole.slice(1)}:**\n`;
      response += `Key skills: ${roleData.skills.join(', ')}\n\n`;
      response += `**Learning path:** ${roleData.career_path}\n\n`;
    } else {
      response += "**General recommendations:**\n";
      response += "• Choose a programming language (Python, JavaScript, Java)\n";
      response += "• Learn version control with Git\n";
      response += "• Practice problem-solving and algorithms\n";
      response += "• Develop communication skills\n\n";
    }

    if (experienceLevel === 'Fresher') {
      response += "**As a fresher, focus on:**\n";
      response += "• Building 3-5 portfolio projects\n";
      response += "• Contributing to open source\n";
      response += "• Networking with other developers\n";
    }

    return response;
  }

  handleCareerAdvice(message, context) {
    const experienceLevel = context.experienceLevel || 'Fresher';
    const adviceKey = experienceLevel === 'Fresher' ? 'getting started' : 'skill development';
    const advice = this.knowledgeBase.advice[adviceKey];
    
    let response = `**Career advice for ${experienceLevel} level:**\n\n`;
    
    advice.forEach((tip, index) => {
      response += `${index + 1}. ${tip}\n`;
    });

    response += "\n**Additional tips:**\n";
    response += "• Set clear, measurable goals\n";
    response += "• Seek feedback regularly\n";
    response += "• Stay updated with industry trends\n";
    
    return response;
  }

  handleInterviewHelp(message, context) {
    const tips = this.knowledgeBase.advice['interview preparation'];
    
    let response = "**Interview Preparation Guide:**\n\n";
    
    tips.forEach((tip, index) => {
      response += `${index + 1}. ${tip}\n`;
    });

    response += "\n**Common Questions:**\n";
    response += "• Tell me about yourself\n";
    response += "• Why this role/company?\n";
    response += "• Describe a challenging project\n";
    response += "• How do you learn new technologies?\n\n";

    response += "**Technical Tips:**\n";
    response += "• Think out loud when solving problems\n";
    response += "• Ask clarifying questions\n";
    response += "• Consider edge cases\n";
    
    return response;
  }

  handleLearningResources(message, context) {
    const freeResources = this.knowledgeBase.resources['free_learning'];
    const practiceResources = this.knowledgeBase.resources['practice_platforms'];
    
    let response = "**Learning Resources:**\n\n";
    
    response += "**Free Platforms:**\n";
    freeResources.forEach((resource, index) => {
      response += `${index + 1}. ${resource}\n`;
    });
    
    response += "\n**Practice Platforms:**\n";
    practiceResources.forEach((resource, index) => {
      response += `${index + 1}. ${resource}\n`;
    });

    response += "\n**Learning Tips:**\n";
    response += "• Follow structured curriculum\n";
    response += "• Practice daily coding\n";
    response += "• Build projects to apply learning\n";
    
    return response;
  }

  handleSalaryInquiry(message, context) {
    const userRole = context.userRole?.toLowerCase() || '';
    
    let response = "**Salary Information:**\n\n";
    
    if (userRole && this.knowledgeBase.roles[userRole]) {
      const roleData = this.knowledgeBase.roles[userRole];
      response += `**${userRole.charAt(0).toUpperCase() + userRole.slice(1)}:**\n`;
      response += `${roleData.salary_range}\n\n`;
    } else {
      response += "**General Ranges (USD):**\n";
      response += "• Entry-level: $45,000 - $70,000\n";
      response += "• Mid-level: $70,000 - $100,000\n";
      response += "• Senior: $100,000 - $150,000+\n\n";
    }

    response += "**Factors affecting salary:**\n";
    response += "• Location and cost of living\n";
    response += "• Company size and industry\n";
    response += "• Experience and skill level\n";
    response += "• Specific technologies\n";
    
    return response;
  }

  handleGreeting(context) {
    return `Hello! 👋 I'm your CareerBot, here to help with your tech career journey.

I can help with:
• **Career guidance** - Finding the right role
• **Skill recommendations** - What to learn next
• **Interview prep** - Tips and strategies
• **Learning resources** - Best platforms and courses
• **Salary insights** - Market information

What would you like to know about today?`;
  }

  handleGeneral(message, context) {
    return `I'm not sure I understand your question, but I'm here to help!

I can assist with:
• Career path guidance
• Skill development advice
• Interview preparation
• Learning resources
• Salary information

Could you try rephrasing your question or let me know which area you'd like help with?`;
  }

  updateConversationHistory(sessionId, userMessage, botResponse, context) {
    const session = this.conversationContext.get(sessionId);
    if (session) {
      session.messages.push(
        {
          role: 'user',
          content: userMessage,
          timestamp: new Date()
        },
        {
          role: 'assistant',
          content: botResponse,
          timestamp: new Date()
        }
      );
      
      session.lastActivity = new Date();
      session.context = context;
      
      // Keep only last 20 messages
      if (session.messages.length > 20) {
        session.messages = session.messages.slice(-20);
      }
    }
  }

  getConversationHistory(sessionId) {
    const session = this.conversationContext.get(sessionId);
    return session ? session.messages : [];
  }
}

module.exports = new CareerBotService();
