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
              },
              {
                title: 'Task Manager',
                description: 'Create a to-do application with local storage',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'JavaScript.info', url: 'https://javascript.info', type: 'Tutorial' },
              { title: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net', type: 'Course' }
            ],
            estimatedHours: 60
          },
          {
            phase: 'Month 3-4',
            title: 'React Development',
            description: 'Learn modern React development with hooks and state management',
            topics: ['React Components', 'Hooks', 'State Management', 'React Router'],
            projects: [
              {
                title: 'E-commerce Frontend',
                description: 'Build a shopping cart application with React',
                difficulty: 'Intermediate'
              },
              {
                title: 'Blog Platform',
                description: 'Create a blog with CRUD operations',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'React Documentation', url: 'https://react.dev', type: 'Documentation' },
              { title: 'React Course by Scrimba', url: 'https://scrimba.com/learn/learnreact', type: 'Course' }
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
              { title: 'Git Documentation', url: 'https://git-scm.com/doc', type: 'Documentation' },
              { title: 'Jest Testing', url: 'https://jestjs.io', type: 'Documentation' }
            ],
            estimatedHours: 50
          },
          {
            phase: 'Month 5-6',
            title: 'Job Preparation',
            description: 'Prepare for interviews and job applications',
            topics: ['Portfolio Optimization', 'Interview Prep', 'Networking', 'Job Applications'],
            projects: [
              {
                title: 'Capstone Project',
                description: 'Build a complex application demonstrating all skills',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'LeetCode', url: 'https://leetcode.com', type: 'Practice' },
              { title: 'Interview Cake', url: 'https://interviewcake.com', type: 'Practice' }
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
            topics: ['Python/Node.js Basics', 'Data Structures', 'Algorithms', 'OOP Concepts'],
            projects: [
              {
                title: 'CLI Calculator',
                description: 'Build a command-line calculator application',
                difficulty: 'Beginner'
              },
              {
                title: 'File Manager',
                description: 'Create a file management system',
                difficulty: 'Beginner'
              }
            ],
            resources: [
              { title: 'Python Documentation', url: 'https://docs.python.org', type: 'Documentation' },
              { title: 'Node.js Guide', url: 'https://nodejs.org/en/docs', type: 'Documentation' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 2-3',
            title: 'Web Frameworks',
            description: 'Learn backend frameworks and API development',
            topics: ['Express.js/Django', 'REST APIs', 'Middleware', 'Authentication'],
            projects: [
              {
                title: 'RESTful API',
                description: 'Build a complete REST API with CRUD operations',
                difficulty: 'Intermediate'
              },
              {
                title: 'User Authentication System',
                description: 'Implement JWT-based authentication',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'Express.js Guide', url: 'https://expressjs.com', type: 'Documentation' },
              { title: 'Django Tutorial', url: 'https://djangoproject.com', type: 'Tutorial' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 3-4',
            title: 'Database Management',
            description: 'Master database design and operations',
            topics: ['SQL Fundamentals', 'Database Design', 'MongoDB', 'Query Optimization'],
            projects: [
              {
                title: 'Inventory Management System',
                description: 'Build a system with complex database relationships',
                difficulty: 'Intermediate'
              },
              {
                title: 'Analytics Dashboard API',
                description: 'Create APIs for data visualization',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'PostgreSQL Tutorial', url: 'https://postgresqltutorial.com', type: 'Tutorial' },
              { title: 'MongoDB University', url: 'https://university.mongodb.com', type: 'Course' }
            ],
            estimatedHours: 60
          },
          {
            phase: 'Month 4-5',
            title: 'DevOps & Deployment',
            description: 'Learn deployment and infrastructure management',
            topics: ['Docker', 'AWS/Cloud Platforms', 'CI/CD', 'Monitoring'],
            projects: [
              {
                title: 'Microservices Architecture',
                description: 'Build and deploy a microservices-based application',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'Docker Documentation', url: 'https://docs.docker.com', type: 'Documentation' },
              { title: 'AWS Free Tier', url: 'https://aws.amazon.com/free', type: 'Practice' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 5-6',
            title: 'Job Preparation',
            description: 'Prepare for backend developer interviews',
            topics: ['System Design', 'Code Reviews', 'Portfolio Development', 'Interview Prep'],
            projects: [
              {
                title: 'Social Media Backend',
                description: 'Build a scalable social media API',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'Tutorial' },
              { title: 'HackerRank', url: 'https://hackerrank.com', type: 'Practice' }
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
            description: 'Build strong foundation in Python and statistical concepts',
            topics: ['Python Programming', 'Statistics', 'Probability', 'Data Types'],
            projects: [
              {
                title: 'Statistical Analysis Report',
                description: 'Analyze a dataset and create statistical summaries',
                difficulty: 'Beginner'
              },
              {
                title: 'Data Cleaning Pipeline',
                description: 'Build automated data cleaning scripts',
                difficulty: 'Beginner'
              }
            ],
            resources: [
              { title: 'Kaggle Learn', url: 'https://kaggle.com/learn', type: 'Course' },
              { title: 'Khan Academy Statistics', url: 'https://khanacademy.org', type: 'Course' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 2-3',
            title: 'Data Analysis Tools',
            description: 'Master essential data analysis libraries',
            topics: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebooks'],
            projects: [
              {
                title: 'Exploratory Data Analysis',
                description: 'Comprehensive EDA on a real-world dataset',
                difficulty: 'Intermediate'
              },
              {
                title: 'Sales Dashboard',
                description: 'Create interactive data visualizations',
                difficulty: 'Intermediate'
              }
            ],
            resources: [
              { title: 'Pandas Documentation', url: 'https://pandas.pydata.org', type: 'Documentation' },
              { title: 'Matplotlib Tutorials', url: 'https://matplotlib.org/tutorials', type: 'Tutorial' }
            ],
            estimatedHours: 70
          },
          {
            phase: 'Month 3-4',
            title: 'Machine Learning',
            description: 'Learn machine learning algorithms and applications',
            topics: ['Scikit-learn', 'Supervised Learning', 'Unsupervised Learning', 'Model Evaluation'],
            projects: [
              {
                title: 'Predictive Model',
                description: 'Build a machine learning model for prediction',
                difficulty: 'Intermediate'
              },
              {
                title: 'Recommendation System',
                description: 'Create a product recommendation engine',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'Scikit-learn Documentation', url: 'https://scikit-learn.org', type: 'Documentation' },
              { title: 'Coursera ML Course', url: 'https://coursera.org', type: 'Course' }
            ],
            estimatedHours: 80
          },
          {
            phase: 'Month 4-5',
            title: 'Advanced Analytics',
            description: 'Explore advanced techniques and tools',
            topics: ['Deep Learning', 'TensorFlow/PyTorch', 'Time Series', 'Big Data Tools'],
            projects: [
              {
                title: 'Deep Learning Project',
                description: 'Build a neural network for image classification',
                difficulty: 'Advanced'
              },
              {
                title: 'Time Series Forecasting',
                description: 'Predict future trends using historical data',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'TensorFlow Tutorials', url: 'https://tensorflow.org/tutorials', type: 'Tutorial' },
              { title: 'Deep Learning Book', url: 'https://deeplearningbook.org', type: 'Course' }
            ],
            estimatedHours: 90
          },
          {
            phase: 'Month 5-6',
            title: 'Portfolio & Job Prep',
            description: 'Build portfolio and prepare for data science interviews',
            topics: ['Portfolio Development', 'Technical Communication', 'Interview Prep', 'Industry Knowledge'],
            projects: [
              {
                title: 'End-to-End ML Project',
                description: 'Complete machine learning project from data to deployment',
                difficulty: 'Advanced'
              }
            ],
            resources: [
              { title: 'Kaggle Competitions', url: 'https://kaggle.com/competitions', type: 'Practice' },
              { title: 'Towards Data Science', url: 'https://towardsdatascience.com', type: 'Tutorial' }
            ],
            estimatedHours: 60
          }
        ]
      }
    };
  }

  generateRoadmap(userProfile, targetRole, timeframe = '6 months', learningHours = 10) {
    const template = this.roadmapTemplates[targetRole];
    
    if (!template) {
      throw new Error(`No roadmap template available for ${targetRole}`);
    }

    // Customize the roadmap based on user's current skills
    const customizedPhases = this.customizePhases(template.phases, userProfile.skills || []);

    // Adjust timeline based on user's availability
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
      // Filter out topics the user already knows
      const filteredTopics = phase.topics.filter(topic => 
        !userSkillsLower.some(userSkill => 
          topic.toLowerCase().includes(userSkill) || 
          userSkill.includes(topic.toLowerCase())
        )
      );

      // Adjust difficulty based on existing skills
      const adjustedProjects = phase.projects.map(project => {
        if (userSkillsLower.length > 5) {
          // User has many skills, increase difficulty
          return {
            ...project,
            difficulty: project.difficulty === 'Beginner' ? 'Intermediate' : project.difficulty
          };
        }
        return project;
      });

      return {
        ...phase,
        topics: filteredTopics.length > 0 ? filteredTopics : phase.topics,
        projects: adjustedProjects,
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
        estimatedHours: Math.round(phase.estimatedHours * (learningHours / 10)) // Adjust based on available hours
      };
    });
  }

  parseTimeframe(timeframe) {
    const match = timeframe.match(/(\d+)\s*month/i);
    return match ? parseInt(match[1]) : 6; // Default to 6 months
  }

  extractTargetSkills(phases) {
    const skills = new Set();
    phases.forEach(phase => {
      phase.topics.forEach(topic => skills.add(topic));
    });
    return Array.from(skills);
  }

  // Generate skill gap analysis
  analyzeSkillGaps(userSkills, jobRequiredSkills) {
    const userSkillsLower = (userSkills || []).map(skill => skill.toLowerCase());
    const requiredSkillsLower = (jobRequiredSkills || []).map(skill => skill.toLowerCase());

    const matchedSkills = [];
    const missingSkills = [];

    requiredSkillsLower.forEach(requiredSkill => {
      const isMatched = userSkillsLower.some(userSkill => 
        userSkill.includes(requiredSkill) || 
        requiredSkill.includes(userSkill) ||
        this.calculateSimilarity(userSkill, requiredSkill) > 0.8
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

  calculateSimilarity(str1, str2) {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  levenshteinDistance(str1, str2) {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }

  generateSkillRecommendations(missingSkills) {
    const recommendations = [];
    
    missingSkills.forEach(skill => {
      const recommendation = this.getSkillLearningResource(skill);
      if (recommendation) {
        recommendations.push(recommendation);
      }
    });

    return recommendations;
  }

  getSkillLearningResource(skill) {
    const resourceMap = {
      'react': { title: 'React Tutorial', url: 'https://react.dev/learn', type: 'Tutorial' },
      'python': { title: 'Python.org Tutorial', url: 'https://python.org/tutorial', type: 'Tutorial' },
      'javascript': { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', type: 'Documentation' },
      'node.js': { title: 'Node.js Getting Started', url: 'https://nodejs.org/en/docs/guides/getting-started-guide', type: 'Tutorial' },
      'sql': { title: 'W3Schools SQL Tutorial', url: 'https://w3schools.com/sql', type: 'Tutorial' },
      'docker': { title: 'Docker Get Started', url: 'https://docs.docker.com/get-started', type: 'Documentation' }
    };

    return resourceMap[skill.toLowerCase()] || {
      title: `Learn ${skill}`,
      url: `https://www.google.com/search?q=learn+${encodeURIComponent(skill)}+tutorial`,
      type: 'Search'
    };
  }
}

module.exports = new RoadmapGeneratorService();
