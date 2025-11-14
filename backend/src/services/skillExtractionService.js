const natural = require('natural');

// Comprehensive skill dictionary for different domains
const SKILL_DICTIONARY = {
  // Programming Languages
  programming: [
    'javascript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust', 'kotlin',
    'swift', 'typescript', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash', 'powershell'
  ],
  
  // Web Technologies
  web: [
    'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask',
    'laravel', 'symfony', 'spring', 'asp.net', 'bootstrap', 'tailwind', 'sass', 'less',
    'webpack', 'gulp', 'grunt', 'npm', 'yarn', 'jquery', 'ajax', 'rest', 'graphql'
  ],

  // Mobile Development
  mobile: [
    'android', 'ios', 'flutter', 'react native', 'xamarin', 'ionic', 'cordova',
    'kotlin', 'swift', 'objective-c', 'dart'
  ],

  // Databases
  databases: [
    'mysql', 'postgresql', 'mongodb', 'redis', 'sqlite', 'oracle', 'sql server',
    'firebase', 'dynamodb', 'cassandra', 'elasticsearch', 'neo4j'
  ],

  // Cloud & DevOps
  cloud: [
    'aws', 'azure', 'google cloud', 'docker', 'kubernetes', 'jenkins', 'git', 'github',
    'gitlab', 'bitbucket', 'ci/cd', 'terraform', 'ansible', 'nginx', 'apache'
  ],

  // Data Science & AI
  datascience: [
    'machine learning', 'deep learning', 'artificial intelligence', 'tensorflow',
    'pytorch', 'keras', 'scikit-learn', 'pandas', 'numpy', 'matplotlib', 'seaborn',
    'jupyter', 'tableau', 'power bi', 'sql', 'statistics', 'data analysis'
  ],

  // Design
  design: [
    'photoshop', 'illustrator', 'figma', 'sketch', 'adobe xd', 'indesign', 'canva',
    'ui/ux', 'user experience', 'user interface', 'wireframing', 'prototyping'
  ],

  // Soft Skills
  soft: [
    'communication', 'leadership', 'teamwork', 'problem solving', 'analytical thinking',
    'creativity', 'adaptability', 'time management', 'project management', 'collaboration'
  ]
};

// Role patterns for different career tracks
const ROLE_PATTERNS = {
  'Frontend Developer': ['frontend', 'front-end', 'ui developer', 'web developer', 'react developer'],
  'Backend Developer': ['backend', 'back-end', 'server', 'api developer', 'node developer'],
  'Full Stack Developer': ['full stack', 'fullstack', 'full-stack', 'web developer'],
  'Data Scientist': ['data scientist', 'data analyst', 'machine learning', 'ai engineer'],
  'Mobile Developer': ['mobile developer', 'android developer', 'ios developer', 'app developer'],
  'DevOps Engineer': ['devops', 'cloud engineer', 'infrastructure', 'site reliability'],
  'UI/UX Designer': ['ui designer', 'ux designer', 'product designer', 'visual designer'],
  'Product Manager': ['product manager', 'project manager', 'scrum master'],
  'Quality Assurance': ['qa engineer', 'test engineer', 'quality assurance', 'automation tester']
};

class SkillExtractionService {
  constructor() {
    this.tokenizer = new natural.WordTokenizer();
    this.stemmer = natural.PorterStemmer;
    this.allSkills = this.flattenSkills();
  }

  flattenSkills() {
    const skills = [];
    Object.values(SKILL_DICTIONARY).forEach(category => {
      skills.push(...category);
    });
    return skills.map(skill => skill.toLowerCase());
  }

  // Main extraction method
  extractSkillsFromText(text) {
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

    const normalizedText = text.toLowerCase();
    const tokens = this.tokenizer.tokenize(normalizedText);
    
    // Extract skills
    const extractedSkills = this.findSkills(normalizedText, tokens);
    
    // Extract potential roles
    const extractedRoles = this.findRoles(normalizedText);

    return {
      skills: extractedSkills,
      roles: extractedRoles,
      metadata: {
        textLength: text.length,
        processingTime: Date.now() - startTime,
        method: 'NLP'
      }
    };
  }

  findSkills(text, tokens) {
    const foundSkills = [];
    const skillCounts = new Map();

    // Direct skill matching
    this.allSkills.forEach(skill => {
      const skillWords = skill.split(' ');
      
      if (skillWords.length === 1) {
        // Single word skill
        const regex = new RegExp(`\\b${this.escapeRegex(skill)}\\b`, 'gi');
        const matches = text.match(regex);
        if (matches) {
          skillCounts.set(skill, matches.length);
        }
      } else {
        // Multi-word skill
        const regex = new RegExp(this.escapeRegex(skill), 'gi');
        const matches = text.match(regex);
        if (matches) {
          skillCounts.set(skill, matches.length);
        }
      }
    });

    // Convert to structured format with confidence scores
    skillCounts.forEach((count, skill) => {
      const confidence = Math.min(count * 0.3, 1.0); // Higher frequency = higher confidence
      foundSkills.push({
        skill: this.capitalizeSkill(skill),
        confidence: Math.round(confidence * 100) / 100,
        category: this.getSkillCategory(skill),
        frequency: count
      });
    });

    // Sort by confidence and take top skills
    return foundSkills
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 20); // Limit to top 20 skills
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
      .slice(0, 5); // Top 5 roles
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
    // Special cases
    const specialCases = {
      'javascript': 'JavaScript',
      'typescript': 'TypeScript',
      'node.js': 'Node.js',
      'react': 'React',
      'angular': 'Angular',
      'vue': 'Vue.js',
      'html': 'HTML',
      'css': 'CSS',
      'ui/ux': 'UI/UX',
      'mysql': 'MySQL',
      'postgresql': 'PostgreSQL',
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

  // Validate and clean extracted skills
  validateSkills(extractedSkills, userInput = []) {
    return extractedSkills.map(skill => ({
      ...skill,
      verified: userInput.includes(skill.skill.toLowerCase()),
      source: 'CV'
    }));
  }
}

module.exports = new SkillExtractionService();
