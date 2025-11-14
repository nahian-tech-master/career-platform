const Resource = require('../models/Resource');
const Job = require('../models/Job');
const User = require('../models/User');

class SkillGapAnalysisService {
  
  /**
   * Analyze skill gaps between user skills and job requirements
   * @param {Object} user - User object with skills
   * @param {Object} job - Job object with required skills
   * @returns {Object} Complete skill gap analysis with recommendations
   */
  async analyzeJobSkillGaps(user, job) {
    try {
      const userSkills = (user.skills || []).map(s => s.toLowerCase().trim());
      const jobSkills = (job.requiredSkills || []).map(s => s.toLowerCase().trim());
      
      // Basic skill matching
      const analysis = this.performSkillMatching(userSkills, jobSkills);
      
      // Get learning resource recommendations for missing skills
      const resourceRecommendations = await this.getResourceRecommendations(analysis.missingSkills);
      
      // Calculate learning priority and time estimates
      const learningPlan = this.generateLearningPlan(analysis.missingSkills, job);
      
      return {
        jobInfo: {
          title: job.title,
          company: job.company,
          jobId: job._id
        },
        skillAnalysis: {
          matchPercentage: analysis.matchPercentage,
          totalSkillsRequired: analysis.totalRequired,
          matchedSkills: analysis.matchedSkills,
          missingSkills: analysis.missingSkills,
          skillStrength: this.calculateSkillStrength(analysis)
        },
        recommendations: {
          resources: resourceRecommendations,
          learningPlan: learningPlan,
          estimatedTimeToClose: this.estimateTimeToCloseGaps(analysis.missingSkills)
        },
        nextSteps: this.generateNextSteps(analysis, job)
      };
    } catch (error) {
      console.error('Skill gap analysis error:', error);
      throw error;
    }
  }
  
  /**
   * Perform basic skill matching logic
   */
  performSkillMatching(userSkills, jobSkills) {
    const matchedSkills = [];
    const missingSkills = [];
    const partialMatches = [];
    
    jobSkills.forEach(jobSkill => {
      let isMatched = false;
      let isPartialMatch = false;
      
      // Exact match
      if (userSkills.includes(jobSkill)) {
        matchedSkills.push(jobSkill);
        isMatched = true;
      } else {
        // Partial match (contains or similar)
        const partialMatch = userSkills.find(userSkill => 
          userSkill.includes(jobSkill) || 
          jobSkill.includes(userSkill) ||
          this.areSimilarSkills(userSkill, jobSkill)
        );
        
        if (partialMatch) {
          partialMatches.push({
            required: jobSkill,
            userHas: partialMatch,
            confidence: this.calculateMatchConfidence(partialMatch, jobSkill)
          });
          isPartialMatch = true;
        }
      }
      
      if (!isMatched && !isPartialMatch) {
        missingSkills.push(jobSkill);
      }
    });
    
    const matchPercentage = jobSkills.length > 0 
      ? Math.round(((matchedSkills.length + (partialMatches.length * 0.5)) / jobSkills.length) * 100)
      : 0;
    
    return {
      matchPercentage,
      matchedSkills,
      missingSkills,
      partialMatches,
      totalRequired: jobSkills.length
    };
  }
  
  /**
   * Get learning resource recommendations from database
   */
  async getResourceRecommendations(missingSkills) {
    try {
      const recommendations = [];
      
      for (const skill of missingSkills) {
        // Find resources related to this skill
        const resources = await Resource.find({
          relatedSkills: { $regex: skill, $options: 'i' }
        }).limit(3);
        
        // If no specific resources found, find generic programming resources
        if (resources.length === 0) {
          const genericResources = await Resource.find({
            $or: [
              { relatedSkills: { $regex: 'programming', $options: 'i' } },
              { relatedSkills: { $regex: 'development', $options: 'i' } },
              { title: { $regex: skill, $options: 'i' } }
            ]
          }).limit(2);
          
          resources.push(...genericResources);
        }
        
        recommendations.push({
          skill: skill,
          resources: resources.map(resource => ({
            id: resource._id,
            title: resource.title,
            platform: resource.platform,
            url: resource.url,
            cost: resource.cost,
            relatedSkills: resource.relatedSkills
          })),
          // Add fallback resources if database has none
          fallbackResources: resources.length === 0 ? this.getFallbackResources(skill) : []
        });
      }
      
      return recommendations;
    } catch (error) {
      console.error('Error getting resource recommendations:', error);
      return missingSkills.map(skill => ({
        skill: skill,
        resources: [],
        fallbackResources: this.getFallbackResources(skill)
      }));
    }
  }
  
  /**
   * Generate fallback resources when database has none
   */
  getFallbackResources(skill) {
    const fallbackMap = {
      'react': [
        { title: 'Official React Tutorial', url: 'https://react.dev/learn', platform: 'React.dev', cost: 'Free' },
        { title: 'React Course', url: 'https://freecodecamp.org', platform: 'FreeCodeCamp', cost: 'Free' }
      ],
      'javascript': [
        { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', platform: 'MDN', cost: 'Free' },
        { title: 'JavaScript Course', url: 'https://javascript.info', platform: 'JavaScript.info', cost: 'Free' }
      ],
      'python': [
        { title: 'Python Tutorial', url: 'https://python.org/tutorial', platform: 'Python.org', cost: 'Free' },
        { title: 'Python Course', url: 'https://freecodecamp.org', platform: 'FreeCodeCamp', cost: 'Free' }
      ],
      'node.js': [
        { title: 'Node.js Getting Started', url: 'https://nodejs.org/en/docs/guides/getting-started-guide', platform: 'Node.js', cost: 'Free' }
      ],
      'sql': [
        { title: 'W3Schools SQL Tutorial', url: 'https://w3schools.com/sql', platform: 'W3Schools', cost: 'Free' }
      ]
    };
    
    return fallbackMap[skill.toLowerCase()] || [
      {
        title: `Learn ${skill}`,
        url: `https://www.google.com/search?q=learn+${encodeURIComponent(skill)}+tutorial`,
        platform: 'Google Search',
        cost: 'Free'
      }
    ];
  }
  
  /**
   * Generate learning plan with priorities
   */
  generateLearningPlan(missingSkills, job) {
    const skillPriorities = {
      // Core programming skills
      'javascript': 1,
      'python': 1,
      'java': 1,
      'react': 2,
      'angular': 2,
      'vue': 2,
      'node.js': 2,
      'express': 3,
      'mongodb': 3,
      'sql': 2,
      'git': 3,
      'html': 3,
      'css': 3
    };
    
    return missingSkills.map(skill => ({
      skill: skill,
      priority: skillPriorities[skill.toLowerCase()] || 4,
      estimatedHours: this.estimateSkillLearningTime(skill),
      category: this.categorizeSkill(skill),
      prerequisite: this.getPrerequisites(skill)
    })).sort((a, b) => a.priority - b.priority);
  }
  
  /**
   * Calculate estimated time to close skill gaps
   */
  estimateTimeToCloseGaps(missingSkills) {
    const totalHours = missingSkills.reduce((total, skill) => {
      return total + this.estimateSkillLearningTime(skill);
    }, 0);
    
    return {
      totalHours: totalHours,
      weeksAt10HoursPerWeek: Math.ceil(totalHours / 10),
      weeksAt20HoursPerWeek: Math.ceil(totalHours / 20),
      recommendation: totalHours <= 40 ? '1-2 months' : totalHours <= 120 ? '3-6 months' : '6+ months'
    };
  }
  
  /**
   * Generate actionable next steps
   */
  generateNextSteps(analysis, job) {
    const steps = [];
    
    if (analysis.matchPercentage >= 80) {
      steps.push({
        action: 'apply',
        title: 'Apply Now!',
        description: 'You have strong skills match. Apply for this position.',
        priority: 'high'
      });
    }
    
    if (analysis.missingSkills.length > 0) {
      const topSkills = analysis.missingSkills.slice(0, 3);
      steps.push({
        action: 'learn',
        title: `Focus on ${topSkills.join(', ')}`,
        description: `Start with these high-priority skills to improve your match.`,
        priority: analysis.matchPercentage >= 60 ? 'medium' : 'high'
      });
    }
    
    if (analysis.partialMatches && analysis.partialMatches.length > 0) {
      steps.push({
        action: 'strengthen',
        title: 'Strengthen Related Skills',
        description: `You have similar skills. Deepen your knowledge in ${analysis.partialMatches.map(m => m.required).join(', ')}.`,
        priority: 'medium'
      });
    }
    
    steps.push({
      action: 'save',
      title: 'Save Job for Later',
      description: 'Keep tracking this job while you improve your skills.',
      priority: 'low'
    });
    
    return steps;
  }
  
  /**
   * Helper methods
   */
  areSimilarSkills(skill1, skill2) {
    const similarityMap = {
      'js': 'javascript',
      'ts': 'typescript',
      'py': 'python',
      'react.js': 'react',
      'vue.js': 'vue',
      'node': 'node.js',
      'nodejs': 'node.js',
      'mongo': 'mongodb',
      'postgresql': 'sql',
      'mysql': 'sql'
    };
    
    const normalized1 = similarityMap[skill1.toLowerCase()] || skill1.toLowerCase();
    const normalized2 = similarityMap[skill2.toLowerCase()] || skill2.toLowerCase();
    
    return normalized1 === normalized2;
  }
  
  calculateMatchConfidence(userSkill, jobSkill) {
    if (userSkill.includes(jobSkill) || jobSkill.includes(userSkill)) {
      return 0.8;
    }
    if (this.areSimilarSkills(userSkill, jobSkill)) {
      return 0.9;
    }
    return 0.5;
  }
  
  calculateSkillStrength(analysis) {
    if (analysis.matchPercentage >= 80) return 'Strong';
    if (analysis.matchPercentage >= 60) return 'Good';
    if (analysis.matchPercentage >= 40) return 'Fair';
    return 'Needs Improvement';
  }
  
  estimateSkillLearningTime(skill) {
    const timeMap = {
      'javascript': 60,
      'python': 50,
      'react': 40,
      'angular': 45,
      'vue': 35,
      'node.js': 30,
      'sql': 25,
      'mongodb': 20,
      'git': 15,
      'html': 20,
      'css': 25
    };
    
    return timeMap[skill.toLowerCase()] || 30;
  }
  
  categorizeSkill(skill) {
    const categories = {
      'javascript': 'Programming Language',
      'python': 'Programming Language',
      'java': 'Programming Language',
      'react': 'Frontend Framework',
      'angular': 'Frontend Framework',
      'vue': 'Frontend Framework',
      'node.js': 'Backend Runtime',
      'express': 'Backend Framework',
      'mongodb': 'Database',
      'sql': 'Database',
      'git': 'Version Control',
      'html': 'Markup Language',
      'css': 'Styling'
    };
    
    return categories[skill.toLowerCase()] || 'Technical Skill';
  }
  
  getPrerequisites(skill) {
    const prerequisites = {
      'react': ['javascript', 'html', 'css'],
      'angular': ['javascript', 'typescript', 'html', 'css'],
      'vue': ['javascript', 'html', 'css'],
      'node.js': ['javascript'],
      'express': ['javascript', 'node.js'],
      'mongodb': ['database basics'],
      'sql': ['database basics']
    };
    
    return prerequisites[skill.toLowerCase()] || [];
  }
  
  /**
   * Get skill gap analysis for multiple jobs (for comparison)
   */
  async analyzeMultipleJobs(user, jobIds) {
    try {
      const jobs = await Job.find({ _id: { $in: jobIds } });
      const analyses = [];
      
      for (const job of jobs) {
        const analysis = await this.analyzeJobSkillGaps(user, job);
        analyses.push(analysis);
      }
      
      // Sort by match percentage
      return analyses.sort((a, b) => b.skillAnalysis.matchPercentage - a.skillAnalysis.matchPercentage);
    } catch (error) {
      console.error('Multiple job analysis error:', error);
      throw error;
    }
  }
}

module.exports = new SkillGapAnalysisService();
