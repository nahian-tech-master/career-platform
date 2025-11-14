const natural = require('natural');
const geminiService = require('./geminiService');

// Comprehensive skill dictionary
const SKILL_DICTIONARY = {
  programming: [
    'javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust', 'kotlin',
    'swift', 'typescript', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash'
  ],
  web: [
    'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask',
    'laravel', 'bootstrap', 'tailwind', 'sass', 'less', 'webpack', 'jquery', 'rest', 'graphql'
  ],
  mobile: [
    'android', 'ios', 'flutter', 'react native', 'xamarin', 'ionic', 'cordova'
  ],
  databases: [
    'mysql', 'postgresql', 'mongodb', 'redis', 'sqlite', 'oracle', 'firebase'
  ],
  cloud: [
    'aws', 'azure', 'google cloud', 'docker', 'kubernetes', 'jenkins', 'git', 'github'
  ],
  datascience: [
    'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'pandas', 'numpy',
    'matplotlib', 'scikit-learn', 'jupyter', 'tableau', 'power bi', 'statistics'
  ],
  design: [
    'photoshop', 'illustrator', 'figma', 'sketch', 'adobe xd', 'ui/ux', 'wireframing'
  ]
};

// Role patterns for career track detection
const ROLE_PATTERNS = {
  'Frontend Developer': ['frontend', 'front-end', 'ui developer', 'react developer'],
  'Backend Developer': ['backend', 'back-end', 'server', 'api developer', 'node developer'],
  'Full Stack Developer': ['full stack', 'fullstack', 'full-stack'],
  'Data Scientist': ['data scientist', 'machine learning', 'ai engineer'],
  'Mobile Developer': ['mobile developer', 'android developer', 'ios developer'],
  'UI/UX Designer': ['ui designer', 'ux designer', 'product designer']
};

class SkillExtractionService {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    this.allSkills = this.flattenSkills();
  }

  flattenSkills() {
    const skills = [];
    Object.values(SKILL_DICTIONARY).forEach(category => {
      skills.push(...category);
    });
    return skills.map(skill => skill.toLowerCase());
  }

  async extractSkillsFromText(text) {
    const startTime = Date.now();
    
    if (!text || text.trim().length === 0) {
      return {
        skills: [],
        roles: [],
        metadata: {
          textLength: 0,
          processingTime: Date.now() - startTime,
          method: 'NLP'
        }
      };
    }

    // Try Gemini AI first for better accuracy
    if (geminiService.isAvailable()) {
      try {
        const geminiResult = await geminiService.extractSkillsFromText(text);
        
        return {
          skills: geminiResult.skills || [],
          roles: geminiResult.roles || [],
          metadata: {
            textLength: text.length,
            processingTime: Date.now() - startTime,
            method: 'Gemini AI'
          }
        };
      } catch (error) {
        console.log('Gemini extraction failed, falling back to NLP:', error.message);
      }
    }

    // Fallback to NLP-based extraction
    const normalizedText = text.toLowerCase();
    const extractedSkills = this.findSkills(normalizedText);
    const extractedRoles = this.findRoles(normalizedText);

    return {
      skills: extractedSkills,
      roles: extractedRoles,
      metadata: {
        textLength: text.length,
        processingTime: Date.now() - startTime,
        method: 'NLP (Fallback)'
      }
    };
  }

  findSkills(text) {
    const foundSkills = [];
    const skillCounts = new Map();

    this.allSkills.forEach(skill => {
      const skillWords = skill.split(' ');
      
      if (skillWords.length === 1) {
        const regex = new RegExp(`\\b${this.escapeRegex(skill)}\\b`, 'gi');
        const matches = text.match(regex);
        if (matches) {
          skillCounts.set(skill, matches.length);
        }
      } else {
        const regex = new RegExp(this.escapeRegex(skill), 'gi');
        const matches = text.match(regex);
        if (matches) {
          skillCounts.set(skill, matches.length);
        }
      }
    });

    skillCounts.forEach((count, skill) => {
      const confidence = Math.min(count * 0.3, 1.0);
      foundSkills.push({
        skill: this.capitalizeSkill(skill),
        confidence: Math.round(confidence * 100) / 100,
        category: this.getSkillCategory(skill),
        frequency: count
      });
    });

    return foundSkills
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 15);
  }

  findRoles(text) {
    const foundRoles = [];

    Object.entries(ROLE_PATTERNS).forEach(([role, patterns]) => {
      let maxConfidence = 0;
      const matchedKeywords = [];

      patterns.forEach(pattern => {
        const regex = new RegExp(this.escapeRegex(pattern), 'gi');
        const matches = text.match(regex);
        if (matches) {
          const confidence = matches.length * 0.4;
          maxConfidence = Math.max(maxConfidence, confidence);
          matchedKeywords.push(pattern);
        }
      });

      if (maxConfidence > 0) {
        foundRoles.push({
          role,
          confidence: Math.min(maxConfidence, 1.0),
          keywords: [...new Set(matchedKeywords)]
        });
      }
    });

    return foundRoles
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 3);
  }

  getSkillCategory(skill) {
    for (const [category, skills] of Object.entries(SKILL_DICTIONARY)) {
      if (skills.includes(skill.toLowerCase())) {
        return category;
      }
    }
    return 'other';
  }

  capitalizeSkill(skill) {
    const specialCases = {
      'javascript': 'JavaScript',
      'typescript': 'TypeScript',
      'node.js': 'Node.js',
      'react': 'React',
      'angular': 'Angular',
      'vue': 'Vue.js',
      'html': 'HTML',
      'css': 'CSS',
      'mysql': 'MySQL',
      'mongodb': 'MongoDB',
      'aws': 'AWS',
      'c++': 'C++',
      'c#': 'C#'
    };

    return specialCases[skill.toLowerCase()] || 
           skill.split(' ').map(word => 
             word.charAt(0).toUpperCase() + word.slice(1)
           ).join(' ');
  }

  escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

module.exports = new SkillExtractionService();
