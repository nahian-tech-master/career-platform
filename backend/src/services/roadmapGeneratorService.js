const geminiService = require('./geminiService');

// Career Roadmap Generation Service
class RoadmapGeneratorService {
  constructor() {
    this.roadmapTemplates = this.initializeTemplates();
  }

  initializeTemplates() {
    return {
      'Frontend Developer': {
        phases: [
          {
            phase: 'Month 1-2',
            title: 'Web Fundamentals',
            description: 'Master the core building blocks of web development',
            topics: ['HTML5 Structure', 'CSS3 Styling', 'JavaScript Basics', 'Responsive Design'],
            projects: [
              {
                title: 'Personal Portfolio Website',
                description: 'Create a responsive portfolio showcasing your projects',
                difficulty: 'Beginner'
              },
              {
                title: 'Landing Page Clone',
                description: 'Recreate a popular website\'s landing page',
                difficulty: 'Beginner'
              }
            ],
            resources: [
              { title: 'MDN Web Docs', url: 'https://developer.mozilla.org', type: 'Documentation' },
              { title: 'FreeCodeCamp', url: 'https://freecodecamp.org', type: 'Course' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 2-3',
            title: 'JavaScript Mastery',
            description: 'Deep dive into JavaScript and modern ES6+ features',
            topics: ['ES6+ Features', 'DOM Manipulation', 'Async Programming', 'APIs'],
            projects: [
              {
                title: 'Weather App',
                description: 'Build a weather application using external APIs',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'JavaScript.info', url: 'https://javascript.info', type: 'Tutorial' }
            ],
            estimatedHours: 60
          },
          {
            phase: 'Month 3-4',
            title: 'React Development',
            description: 'Learn modern React development',
            topics: ['React Components', 'Hooks', 'State Management', 'React Router'],
            projects: [
              {
                title: 'E-commerce Frontend',
                description: 'Build a shopping cart application with React',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'React Documentation', url: 'https://react.dev', type: 'Documentation' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 4-5',
            title: 'Professional Development',
            description: 'Learn industry tools and best practices',
            topics: ['Git & GitHub', 'Testing', 'Build Tools', 'Deployment'],
            projects: [
              {
                title: 'Full-Stack Project',
                description: 'Build and deploy a complete application',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'Git Documentation', url: 'https://git-scm.com/doc', type: 'Documentation' }
            ],
            estimatedHours: 50
          },
          {
            phase: 'Month 5-6',
            title: 'Job Preparation',
            description: 'Prepare for interviews and job applications',
            topics: ['Portfolio Optimization', 'Interview Prep', 'Networking'],
            projects: [
              {
                title: 'Capstone Project',
                description: 'Build a complex application demonstrating all skills',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'LeetCode', url: 'https://leetcode.com', type: 'Practice' }
            ],
            estimatedHours: 40
          }
        ]
      },
      
      'Backend Developer': {
        phases: [
          {
            phase: 'Month 1-2',
            title: 'Programming Fundamentals',
            description: 'Master server-side programming concepts',
            topics: ['Python/Node.js Basics', 'Data Structures', 'Algorithms', 'OOP'],
            projects: [
              {
                title: 'CLI Calculator',
                description: 'Build a command-line calculator application',
                difficulty: 'Beginner'
              }
            ],
            resources: [
              { title: 'Python Documentation', url: 'https://docs.python.org', type: 'Documentation' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 2-3',
            title: 'Web Frameworks',
            description: 'Learn backend frameworks and API development',
            topics: ['Express.js/Django', 'REST APIs', 'Authentication'],
            projects: [
              {
                title: 'RESTful API',
                description: 'Build a complete REST API with CRUD operations',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'Express.js Guide', url: 'https://expressjs.com', type: 'Documentation' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 3-4',
            title: 'Database Management',
            description: 'Master database design and operations',
            topics: ['SQL Fundamentals', 'Database Design', 'MongoDB'],
            projects: [
              {
                title: 'Inventory Management System',
                description: 'Build a system with complex database relationships',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'MongoDB University', url: 'https://university.mongodb.com', type: 'Course' }
            ],
            estimatedHours: 60
          },
          {
            phase: 'Month 4-5',
            title: 'DevOps & Deployment',
            description: 'Learn deployment and infrastructure',
            topics: ['Docker', 'AWS/Cloud', 'CI/CD'],
            projects: [
              {
                title: 'Microservices Architecture',
                description: 'Build and deploy microservices',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'Docker Documentation', url: 'https://docs.docker.com', type: 'Documentation' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 5-6',
            title: 'Job Preparation',
            description: 'Prepare for backend developer interviews',
            topics: ['System Design', 'Code Reviews', 'Interview Prep'],
            projects: [
              {
                title: 'Social Media Backend',
                description: 'Build a scalable social media API',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'Tutorial' }
            ],
            estimatedHours: 50
          }
        ]
      },

      'Data Scientist': {
        phases: [
          {
            phase: 'Month 1-2',
            title: 'Python & Statistics Foundation',
            description: 'Build foundation in Python and statistics',
            topics: ['Python Programming', 'Statistics', 'Probability'],
            projects: [
              {
                title: 'Statistical Analysis Report',
                description: 'Analyze a dataset and create summaries',
                difficulty: 'Beginner'
              }
            ],
            resources: [
              { title: 'Kaggle Learn', url: 'https://kaggle.com/learn', type: 'Course' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 2-3',
            title: 'Data Analysis Tools',
            description: 'Master data analysis libraries',
            topics: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
            projects: [
              {
                title: 'Exploratory Data Analysis',
                description: 'Comprehensive EDA on real-world dataset',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'Pandas Documentation', url: 'https://pandas.pydata.org', type: 'Documentation' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 3-4',
            title: 'Machine Learning',
            description: 'Learn ML algorithms and applications',
            topics: ['Scikit-learn', 'Supervised Learning', 'Model Evaluation'],
            projects: [
              {
                title: 'Predictive Model',
                description: 'Build ML model for prediction',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'Scikit-learn Documentation', url: 'https://scikit-learn.org', type: 'Documentation' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 4-5',
            title: 'Advanced Analytics',
            description: 'Explore advanced techniques',
            topics: ['Deep Learning', 'TensorFlow', 'Time Series'],
            projects: [
              {
                title: 'Deep Learning Project',
                description: 'Build neural network for classification',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'TensorFlow Tutorials', url: 'https://tensorflow.org/tutorials', type: 'Tutorial' }
            ],
            estimatedHours: 90
          },
          {
            phase: 'Month 5-6',
            title: 'Portfolio & Job Prep',
            description: 'Build portfolio and prepare for interviews',
            topics: ['Portfolio Development', 'Technical Communication', 'Interview Prep'],
            projects: [
              {
                title: 'End-to-End ML Project',
                description: 'Complete ML project from data to deployment',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'Kaggle Competitions', url: 'https://kaggle.com/competitions', type: 'Practice' }
            ],
            estimatedHours: 60
          }
        ]
      }
    };
  }

  async generateRoadmap(userProfile, targetRole, timeframe = '6 months', learningHours = 10) {
    // Try Gemini AI first for personalized roadmap
    if (geminiService.isAvailable()) {
      try {
        const geminiRoadmap = await geminiService.generateCareerRoadmap(userProfile, targetRole, timeframe);
        
        return {
          targetRole,
          currentSkills: userProfile.skills || [],
          targetSkills: this.extractTargetSkills(geminiRoadmap.phases || []),
          timeframe,
          learningHoursPerWeek: learningHours,
          phases: geminiRoadmap.phases || [],
          generatedBy: 'Gemini AI',
          progress: {
            completedPhases: 0,
            totalPhases: geminiRoadmap.phases?.length || 0,
            lastUpdated: new Date()
          }
        };
      } catch (error) {
        console.log('Gemini roadmap generation failed, using template:', error.message);
      }
    }

    // Fallback to template-based generation
    const template = this.roadmapTemplates[targetRole];
    
    if (!template) {
      throw new Error(`No roadmap template available for ${targetRole}`);
    }

    const customizedPhases = this.customizePhases(template.phases, userProfile.skills || []);
    const adjustedPhases = this.adjustTimeline(customizedPhases, timeframe, learningHours);

    return {
      targetRole,
      currentSkills: userProfile.skills || [],
      targetSkills: this.extractTargetSkills(template.phases),
      timeframe,
      learningHoursPerWeek: learningHours,
      phases: adjustedPhases,
      generatedBy: 'Template',
      progress: {
        completedPhases: 0,
        totalPhases: adjustedPhases.length,
        lastUpdated: new Date()
      }
    };
  }

  customizePhases(phases, userSkills) {
    const userSkillsLower = userSkills.map(skill => skill.toLowerCase());
    
    return phases.map(phase => {
      const filteredTopics = phase.topics.filter(topic => 
        !userSkillsLower.some(userSkill => 
          topic.toLowerCase().includes(userSkill) || 
          userSkill.includes(topic.toLowerCase())
        )
      );

      return {
        ...phase,
        topics: filteredTopics.length > 0 ? filteredTopics : phase.topics,
        estimatedHours: Math.max(phase.estimatedHours - (userSkills.length * 5), 20)
      };
    });
  }

  adjustTimeline(phases, timeframe, learningHours) {
    const timeframeMonths = this.parseTimeframe(timeframe);
    const totalWeeks = timeframeMonths * 4;
    const weeksPerPhase = Math.floor(totalWeeks / phases.length);

    return phases.map((phase, index) => {
      const startWeek = index * weeksPerPhase + 1;
      const endWeek = Math.min(startWeek + weeksPerPhase - 1, totalWeeks);
      
      return {
        ...phase,
        phase: `Week ${startWeek}-${endWeek}`,
        estimatedHours: Math.round(phase.estimatedHours * (learningHours / 10))
      };
    });
  }

  parseTimeframe(timeframe) {
    const match = timeframe.match(/(\d+)\s*month/i);
    return match ? parseInt(match[1]) : 6;
  }

  extractTargetSkills(phases) {
    const skills = new Set();
    phases.forEach(phase => {
      phase.topics.forEach(topic => skills.add(topic));
    });
    return Array.from(skills);
  }

  analyzeSkillGaps(userSkills, jobRequiredSkills) {
    const userSkillsLower = (userSkills || []).map(skill => skill.toLowerCase());
    const requiredSkillsLower = (jobRequiredSkills || []).map(skill => skill.toLowerCase());

    const matchedSkills = [];
    const missingSkills = [];

    requiredSkillsLower.forEach(requiredSkill => {
      const isMatched = userSkillsLower.some(userSkill => 
        userSkill.includes(requiredSkill) || 
        requiredSkill.includes(userSkill)
      );

      if (isMatched) {
        matchedSkills.push(requiredSkill);
      } else {
        missingSkills.push(requiredSkill);
      }
    });

    const matchPercentage = requiredSkillsLower.length > 0 
      ? Math.round((matchedSkills.length / requiredSkillsLower.length) * 100)
      : 0;

    return {
      matchPercentage,
      matchedSkills,
      missingSkills,
      totalRequired: requiredSkillsLower.length,
      recommendations: this.generateSkillRecommendations(missingSkills)
    };
  }

  generateSkillRecommendations(missingSkills) {
    const resourceMap = {
      'react': { title: 'React Tutorial', url: 'https://react.dev/learn', type: 'Tutorial' },
      'python': { title: 'Python Tutorial', url: 'https://python.org/tutorial', type: 'Tutorial' },
      'javascript': { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', type: 'Documentation' },
      'node.js': { title: 'Node.js Getting Started', url: 'https://nodejs.org/en/docs/guides/getting-started-guide', type: 'Tutorial' },
      'sql': { title: 'W3Schools SQL Tutorial', url: 'https://w3schools.com/sql', type: 'Tutorial' }
    };

    return missingSkills.map(skill => 
      resourceMap[skill.toLowerCase()] || {
        title: `Learn ${skill}`,
        url: `https://www.google.com/search?q=learn+${encodeURIComponent(skill)}+tutorial`,
        type: 'Search'
      }
    );
  }
}

module.exports = new RoadmapGeneratorService();
