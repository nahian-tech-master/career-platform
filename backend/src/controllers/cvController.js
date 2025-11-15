const cvGeneratorService = require('../services/cvGeneratorService');
const User = require('../models/User');

/**
 * Generate CV preview data
 * GET /api/cv/preview
 */
const getCVPreview = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Generate CV data with AI enhancements
    const cvData = await cvGeneratorService.generateCVData(user);

    res.json({
      success: true,
      data: cvData
    });

  } catch (error) {
    console.error('CV preview error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate CV preview',
      details: error.message
    });
  }
};

/**
 * Get CV data for frontend PDF generation
 * POST /api/cv/download-data
 */
const downloadCV = async (req, res) => {
  try {
    const userId = req.user.id;
    const { template = 'modern', customData = null } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Use custom data if provided, otherwise generate from user profile
    const cvData = customData || await cvGeneratorService.generateCVData(user);

    // Return structured data for frontend PDF generation
    res.json({
      success: true,
      data: {
        cvData: cvData,
        template: template,
        filename: `${user.fullName?.replace(/\s+/g, '_') || 'CV'}_${new Date().toISOString().split('T')[0]}.pdf`,
        message: 'CV data ready for frontend PDF generation'
      }
    });

  } catch (error) {
    console.error('CV data error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate CV data',
      details: error.message
    });
  }
};

/**
 * Get CV HTML for preview
 * POST /api/cv/html-preview
 */
const getCVHTML = async (req, res) => {
  try {
    const userId = req.user.id;
    const { template = 'modern', customData = null } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Use custom data if provided, otherwise generate from user profile
    const cvData = customData || await cvGeneratorService.generateCVData(user);

    // Generate HTML
    const htmlContent = await cvGeneratorService.generateCVHTML(cvData, template);

    res.json({
      success: true,
      data: {
        html: htmlContent,
        cvData: cvData
      }
    });

  } catch (error) {
    console.error('CV HTML preview error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate CV HTML',
      details: error.message
    });
  }
};

/**
 * Get CV improvement suggestions
 * POST /api/cv/suggestions
 */
const getCVSuggestions = async (req, res) => {
  try {
    const userId = req.user.id;
    const { targetRole = null, cvData = null } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Use provided CV data or generate from user profile
    const dataToAnalyze = cvData || await cvGeneratorService.generateCVData(user);

    // Generate suggestions
    const suggestions = await cvGeneratorService.generateCVSuggestions(dataToAnalyze, targetRole);

    res.json({
      success: true,
      data: {
        suggestions,
        analysisDate: new Date().toISOString(),
        targetRole: targetRole,
        totalSuggestions: suggestions.length,
        highPriority: suggestions.filter(s => s.priority === 'high').length,
        categories: [...new Set(suggestions.map(s => s.category))]
      }
    });

  } catch (error) {
    console.error('CV suggestions error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate CV suggestions',
      details: error.message
    });
  }
};

/**
 * Update user profile data
 * PUT /api/cv/update-profile
 */
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const updates = req.body;

    // Validate updates
    const allowedFields = ['fullName', 'phone', 'location', 'linkedIn', 'github', 'portfolio', 
                          'skills', 'experience', 'education', 'projects', 'languages'];
    
    const filteredUpdates = {};
    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        filteredUpdates[key] = updates[key];
      }
    });

    const user = await User.findByIdAndUpdate(
      userId, 
      filteredUpdates, 
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        message: 'Profile updated successfully',
        updatedFields: Object.keys(filteredUpdates),
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          skills: user.skills,
          experience: user.experience,
          education: user.education,
          projects: user.projects
        }
      }
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update profile',
      details: error.message
    });
  }
};

/**
 * Get available CV templates
 * GET /api/cv/templates
 */
const getTemplates = async (req, res) => {
  try {
    const templates = [
      {
        id: 'modern',
        name: 'Modern Professional',
        description: 'Clean, modern design with blue accents',
        preview: '/templates/previews/modern.png',
        features: ['ATS-friendly', 'Professional layout', 'Skill highlighting']
      },
      {
        id: 'classic',
        name: 'Classic Traditional',
        description: 'Traditional format suitable for conservative industries',
        preview: '/templates/previews/classic.png',
        features: ['Traditional layout', 'Conservative design', 'Formal structure']
      },
      {
        id: 'creative',
        name: 'Creative Portfolio',
        description: 'Colorful design perfect for creative professionals',
        preview: '/templates/previews/creative.png',
        features: ['Creative design', 'Portfolio focus', 'Visual appeal']
      }
    ];

    res.json({
      success: true,
      data: {
        templates,
        defaultTemplate: 'modern',
        totalTemplates: templates.length
      }
    });

  } catch (error) {
    console.error('Templates error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get templates',
      details: error.message
    });
  }
};

/**
 * Generate LinkedIn profile suggestions
 * POST /api/cv/linkedin-suggestions
 */
const getLinkedInSuggestions = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    const suggestions = [
      {
        section: 'Headline',
        current: user.headline || 'Not set',
        suggestion: 'Create a compelling headline that includes your role, key skills, and value proposition',
        example: `${user.experienceLevel || 'Software'} Developer | ${(user.skills || []).slice(0, 3).join(' • ')} | Building Innovative Solutions`,
        priority: 'high'
      },
      {
        section: 'About Section',
        current: user.about || 'Not set',
        suggestion: 'Write a detailed about section that tells your professional story',
        example: 'Expand on your professional summary with achievements, goals, and personality',
        priority: 'high'
      },
      {
        section: 'Skills',
        current: `${(user.skills || []).length} skills listed`,
        suggestion: 'Add at least 15-20 relevant skills and get endorsements',
        example: 'Include both technical and soft skills relevant to your field',
        priority: 'medium'
      },
      {
        section: 'Experience',
        current: `${(user.experience || []).length} positions`,
        suggestion: 'Add detailed descriptions with quantifiable achievements',
        example: 'Use bullet points with action verbs and specific results',
        priority: 'high'
      },
      {
        section: 'Education',
        current: `${(user.education || []).length} entries`,
        suggestion: 'Complete education section with relevant coursework and achievements',
        example: 'Include GPA (if 3.5+), relevant courses, and academic projects',
        priority: 'medium'
      }
    ];

    res.json({
      success: true,
      data: {
        suggestions,
        profileCompletion: Math.round(((user.skills?.length || 0) + 
                                     (user.experience?.length || 0) + 
                                     (user.education?.length || 0) + 
                                     (user.projects?.length || 0)) / 20 * 100),
        nextSteps: [
          'Complete your profile with missing information',
          'Ask for recommendations from colleagues',
          'Post regular updates about your work',
          'Connect with professionals in your field'
        ]
      }
    });

  } catch (error) {
    console.error('LinkedIn suggestions error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate LinkedIn suggestions',
      details: error.message
    });
  }
};

module.exports = {
  getCVPreview,
  downloadCV,
  getCVHTML,
  getCVSuggestions,
  updateProfile,
  getTemplates,
  getLinkedInSuggestions
};
