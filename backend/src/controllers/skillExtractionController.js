const multer = require('multer');
const pdfParse = require('pdf-parse');
const User = require('../models/User');
const skillExtractionService = require('../services/skillExtractionService');

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.mimetype === 'text/plain') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and text files are allowed'), false);
    }
  }
});

// Extract skills from uploaded CV
const extractFromCV = async (req, res) => {
  try {
    const userId = req.user.id;
    
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    let extractedText = '';
    
    // Extract text from file
    if (req.file.mimetype === 'application/pdf') {
      const pdfData = await pdfParse(req.file.buffer);
      extractedText = pdfData.text;
    } else if (req.file.mimetype === 'text/plain') {
      extractedText = req.file.buffer.toString('utf-8');
    }

    if (!extractedText.trim()) {
      return res.status(400).json({ error: 'Could not extract text from file' });
    }

    // Extract skills using service
    const extraction = await skillExtractionService.extractSkillsFromText(extractedText);
    
    // Update user profile
    const user = await User.findById(userId);
    user.cvText = extractedText;
    user.extractedSkills = extraction.skills.map(skill => ({
      skill: skill.skill,
      confidence: skill.confidence,
      source: 'CV',
      verified: false
    }));
    user.cvFileData = {
      filename: req.file.originalname,
      uploadDate: new Date(),
      extractionStatus: 'completed'
    };
    user.updatedAt = new Date();
    
    await user.save();

    res.json({
      success: true,
      data: {
        extractedSkills: extraction.skills,
        extractedRoles: extraction.roles,
        metadata: extraction.metadata
      }
    });

  } catch (error) {
    console.error('CV extraction error:', error);
    res.status(500).json({ 
      error: 'Failed to extract skills from CV',
      details: error.message 
    });
  }
};

// Extract skills from profile text
const extractFromProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { profileText } = req.body;

    if (!profileText || profileText.trim().length === 0) {
      return res.status(400).json({ error: 'Profile text is required' });
    }

    // Extract skills
    const extraction = await skillExtractionService.extractSkillsFromText(profileText);
    
    // Update user profile
    const user = await User.findById(userId);
    const existingSkills = user.extractedSkills || [];
    
    // Merge with existing skills
    const newSkills = extraction.skills.map(skill => ({
      skill: skill.skill,
      confidence: skill.confidence,
      source: 'Profile',
      verified: false
    }));

    const mergedSkills = [...existingSkills];
    newSkills.forEach(newSkill => {
      const existingIndex = mergedSkills.findIndex(
        existing => existing.skill.toLowerCase() === newSkill.skill.toLowerCase()
      );
      
      if (existingIndex >= 0) {
        if (newSkill.confidence > mergedSkills[existingIndex].confidence) {
          mergedSkills[existingIndex] = newSkill;
        }
      } else {
        mergedSkills.push(newSkill);
      }
    });

    user.extractedSkills = mergedSkills;
    user.updatedAt = new Date();
    await user.save();

    res.json({
      success: true,
      data: {
        extractedSkills: extraction.skills,
        extractedRoles: extraction.roles,
        metadata: extraction.metadata
      }
    });

  } catch (error) {
    console.error('Profile extraction error:', error);
    res.status(500).json({ 
      error: 'Failed to extract skills from profile',
      details: error.message 
    });
  }
};

// Verify/edit extracted skills
const verifySkills = async (req, res) => {
  try {
    const userId = req.user.id;
    const { verifiedSkills, rejectedSkills } = req.body;

    if (!Array.isArray(verifiedSkills)) {
      return res.status(400).json({ error: 'verifiedSkills must be an array' });
    }

    const user = await User.findById(userId);
    const extractedSkills = user.extractedSkills || [];

    // Update verification status
    extractedSkills.forEach(skill => {
      if (verifiedSkills.includes(skill.skill)) {
        skill.verified = true;
      } else if (rejectedSkills && rejectedSkills.includes(skill.skill)) {
        skill.verified = false;
      }
    });

    // Add verified skills to main skills array
    const verifiedSkillsList = extractedSkills
      .filter(skill => skill.verified)
      .map(skill => skill.skill);

    const existingSkills = user.skills || [];
    const uniqueSkills = [...new Set([...existingSkills, ...verifiedSkillsList])];
    
    user.skills = uniqueSkills;
    user.extractedSkills = extractedSkills;
    user.updatedAt = new Date();
    
    await user.save();

    res.json({
      success: true,
      data: {
        verifiedSkills: verifiedSkillsList,
        totalSkills: uniqueSkills,
        extractedSkills: extractedSkills
      }
    });

  } catch (error) {
    console.error('Skill verification error:', error);
    res.status(500).json({ 
      error: 'Failed to verify skills',
      details: error.message 
    });
  }
};

// Get skill suggestions based on role
const getSkillSuggestions = async (req, res) => {
  try {
    const { targetRole } = req.query;
    
    if (!targetRole) {
      return res.status(400).json({ error: 'targetRole is required' });
    }

    const roleSuggestions = {
      'frontend developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Vue', 'Angular', 'TypeScript'],
      'backend developer': ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'Express', 'Django'],
      'data scientist': ['Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Machine Learning', 'Statistics'],
      'mobile developer': ['Swift', 'Kotlin', 'React Native', 'Flutter', 'iOS', 'Android'],
      'devops engineer': ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Terraform', 'Git']
    };

    const suggestions = roleSuggestions[targetRole.toLowerCase()] || [];

    res.json({
      success: true,
      data: {
        targetRole,
        suggestedSkills: suggestions,
        description: `Key skills typically required for ${targetRole} roles`
      }
    });

  } catch (error) {
    console.error('Skill suggestions error:', error);
    res.status(500).json({ 
      error: 'Failed to get skill suggestions',
      details: error.message 
    });
  }
};

module.exports = {
  upload,
  extractFromCV,
  extractFromProfile,
  verifySkills,
  getSkillSuggestions
};
