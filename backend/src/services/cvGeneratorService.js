// Removed PDF generation dependencies - now handled on frontend
const geminiService = require('./geminiService');

class CVGeneratorService {

  /**
   * Generate CV data with AI enhancements
   */
  async generateCVData(user) {
    try {
      // Base CV data from user profile
      const baseData = {
        personalInfo: {
          fullName: user.fullName || 'Your Name',
          email: user.email || 'your.email@example.com',
          phone: user.phone || 'Your Phone',
          location: user.location || 'Your Location',
          linkedIn: user.linkedIn || '',
          github: user.github || '',
          portfolio: user.portfolio || ''
        },
        professionalSummary: '',
        skills: user.skills || [],
        experience: user.experience || [],
        education: user.educationDetails || user.education || [],
        projects: user.projects || [],
        languages: user.languages || ['English'],
        generatedAt: new Date().toLocaleDateString()
      };

      // Generate AI-enhanced professional summary
      if (geminiService.isAvailable()) {
        try {
          const enhancedSummary = await this.generateProfessionalSummary(user);
          baseData.professionalSummary = enhancedSummary;
        } catch (error) {
          console.error('AI summary generation failed:', error);
          baseData.professionalSummary = this.generateTemplateSummary(user);
        }
      } else {
        baseData.professionalSummary = this.generateTemplateSummary(user);
      }

      // Enhance project descriptions if available
      if (baseData.projects.length > 0 && geminiService.isAvailable()) {
        try {
          baseData.projects = await this.enhanceProjectDescriptions(baseData.projects);
        } catch (error) {
          console.error('Project enhancement failed:', error);
        }
      }

      return baseData;
    } catch (error) {
      console.error('CV data generation error:', error);
      throw error;
    }
  }

  /**
   * Generate professional summary using AI
   */
  async generateProfessionalSummary(user) {
    const prompt = `Generate a professional CV summary for a ${user.experienceLevel || 'Software Developer'} with the following information:

Skills: ${(user.skills || []).join(', ')}
Experience Level: ${user.experienceLevel || 'Junior'}
Preferred Track: ${user.preferredTrack || 'Software Development'}
Education: ${user.education && user.education.length > 0 ? user.education[0].degree + ' in ' + user.education[0].field : 'Computer Science background'}

Requirements:
- Write in third person
- Keep it concise (2-3 sentences)
- Highlight key strengths and career goals
- Make it professional and impactful
- Focus on value proposition to employers

Example format: "Results-driven [Role] with [X] years of experience in [technologies]. Proven expertise in [key skills] with a track record of [achievements]. Seeking to leverage [strengths] to contribute to [type of organization]."`;

    return await geminiService.generateText(prompt);
  }

  /**
   * Generate template-based professional summary
   */
  generateTemplateSummary(user) {
    const experience = user.experienceLevel || 'Junior';
    const skills = (user.skills || []).slice(0, 3).join(', ') || 'Software Development';
    const track = user.preferredTrack || 'Software Development';

    const templates = {
      'Fresher': `Motivated ${track} graduate with strong foundation in ${skills}. Passionate about learning new technologies and contributing to innovative projects. Eager to apply academic knowledge and gain hands-on experience in a dynamic development environment.`,
      'Junior': `${experience} ${track} professional with experience in ${skills}. Demonstrates strong problem-solving abilities and commitment to delivering quality solutions. Seeking opportunities to grow technical expertise and make meaningful contributions to development teams.`,
      'Mid': `Experienced ${track} professional with proven expertise in ${skills}. Track record of delivering scalable applications and collaborating effectively with cross-functional teams. Looking to leverage technical leadership skills in challenging development projects.`,
      'Senior': `Senior ${track} professional with extensive experience in ${skills}. Proven ability to architect complex systems, mentor development teams, and drive technical innovation. Committed to delivering high-quality solutions that drive business growth.`
    };

    return templates[experience] || templates['Junior'];
  }

  /**
   * Enhance project descriptions using AI
   */
  async enhanceProjectDescriptions(projects) {
    const enhancedProjects = [];

    for (const project of projects.slice(0, 3)) { // Limit to top 3 projects
      try {
        const prompt = `Enhance this project description for a CV:

Title: ${project.title}
Description: ${project.description}
Technologies: ${project.technologies ? project.technologies.join(', ') : 'Not specified'}

Requirements:
- Make it more professional and impactful
- Use action verbs and quantifiable results where possible
- Keep it concise (1-2 sentences)
- Focus on technical achievements and business value
- Start with a strong action verb

Format: "Verb + what you built + technologies used + impact/result"`;

        const enhancedDescription = await geminiService.generateText(prompt);
        
        enhancedProjects.push({
          ...project,
          description: enhancedDescription,
          originalDescription: project.description
        });
      } catch (error) {
        console.error(`Project enhancement failed for ${project.title}:`, error);
        enhancedProjects.push(project);
      }
    }

    return enhancedProjects;
  }

  /**
   * Generate HTML CV template (moved to frontend)
   * Backend now only provides CV data structure
   */
  generateCVHTML(cvData, template = 'modern') {
    // This method is now deprecated - HTML generation moved to frontend
    // Return structured data instead
    return {
      template: template,
      data: cvData,
      message: 'HTML generation moved to frontend for better performance'
    };
  }

  /**
   * Generate inline HTML template as fallback
   */
  generateInlineHTMLTemplate(data) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personalInfo.fullName} - CV</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; background: #fff; }
        .cv-container { max-width: 800px; margin: 0 auto; padding: 40px 30px; }
        .header { text-align: center; margin-bottom: 30px; border-bottom: 3px solid #2563eb; padding-bottom: 20px; }
        .name { font-size: 2.5em; font-weight: bold; color: #1e40af; margin-bottom: 10px; }
        .contact-info { display: flex; justify-content: center; flex-wrap: wrap; gap: 20px; color: #666; }
        .contact-info span { font-size: 0.9em; }
        .section { margin-bottom: 25px; }
        .section-title { font-size: 1.4em; font-weight: bold; color: #1e40af; margin-bottom: 15px; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; }
        .summary { font-size: 1.1em; line-height: 1.7; color: #4b5563; margin-bottom: 20px; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
        .skill-item { background: #f3f4f6; padding: 8px 12px; border-radius: 20px; text-align: center; font-size: 0.9em; }
        .experience-item, .project-item { margin-bottom: 20px; padding: 15px; background: #f9fafb; border-left: 4px solid #2563eb; }
        .item-title { font-size: 1.2em; font-weight: bold; color: #1e40af; }
        .item-subtitle { color: #6b7280; font-size: 0.95em; margin-bottom: 8px; }
        .item-description { color: #4b5563; line-height: 1.6; }
        .date { float: right; color: #9ca3af; font-size: 0.9em; }
        .education-item { display: flex; justify-content: between; align-items: center; margin-bottom: 10px; }
        .footer { text-align: center; margin-top: 40px; color: #9ca3af; font-size: 0.8em; border-top: 1px solid #e5e7eb; padding-top: 20px; }
        
        @media print {
            body { background: white; }
            .cv-container { padding: 20px; }
            .section { page-break-inside: avoid; }
        }
    </style>
</head>
<body>
    <div class="cv-container">
        <!-- Header -->
        <div class="header">
            <div class="name">${data.personalInfo.fullName}</div>
            <div class="contact-info">
                <span>📧 ${data.personalInfo.email}</span>
                ${data.personalInfo.phone ? `<span>📱 ${data.personalInfo.phone}</span>` : ''}
                ${data.personalInfo.location ? `<span>📍 ${data.personalInfo.location}</span>` : ''}
                ${data.personalInfo.linkedIn ? `<span>💼 LinkedIn</span>` : ''}
                ${data.personalInfo.github ? `<span>💻 GitHub</span>` : ''}
            </div>
        </div>

        <!-- Professional Summary -->
        ${data.professionalSummary ? `
        <div class="section">
            <div class="section-title">Professional Summary</div>
            <div class="summary">${data.professionalSummary}</div>
        </div>
        ` : ''}

        <!-- Skills -->
        ${data.skills.length > 0 ? `
        <div class="section">
            <div class="section-title">Technical Skills</div>
            <div class="skills-grid">
                ${data.skills.map(skill => `<div class="skill-item">${skill}</div>`).join('')}
            </div>
        </div>
        ` : ''}

        <!-- Experience -->
        ${data.experience.length > 0 ? `
        <div class="section">
            <div class="section-title">Professional Experience</div>
            ${data.experience.map(exp => `
                <div class="experience-item">
                    <div class="item-title">${exp.title || 'Position'}</div>
                    <div class="item-subtitle">
                        ${exp.company || 'Company'} 
                        ${exp.startDate ? `<span class="date">${exp.startDate}${exp.endDate ? ` - ${exp.endDate}` : ' - Present'}</span>` : ''}
                    </div>
                    ${exp.description ? `<div class="item-description">${exp.description}</div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}

        <!-- Projects -->
        ${data.projects.length > 0 ? `
        <div class="section">
            <div class="section-title">Key Projects</div>
            ${data.projects.map(project => `
                <div class="project-item">
                    <div class="item-title">${project.title}</div>
                    ${project.technologies ? `<div class="item-subtitle">Technologies: ${Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies}</div>` : ''}
                    <div class="item-description">${project.description}</div>
                    ${project.url ? `<div style="margin-top: 8px;"><a href="${project.url}" target="_blank" style="color: #2563eb;">View Project</a></div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}

        <!-- Education -->
        ${data.education.length > 0 ? `
        <div class="section">
            <div class="section-title">Education</div>
            ${data.education.map(edu => `
                <div class="education-item">
                    <div>
                        <div class="item-title">${edu.degree || 'Degree'}</div>
                        <div class="item-subtitle">${edu.institution || 'Institution'} ${edu.field ? `• ${edu.field}` : ''}</div>
                    </div>
                    ${edu.graduationYear ? `<div class="date">${edu.graduationYear}</div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}

        <!-- Footer -->
        <div class="footer">
            CV generated on ${data.generatedAt} • Career Platform
        </div>
    </div>
</body>
</html>`;
  }

  /**
   * PDF generation moved to frontend
   */
  generatePDF() {
    throw new Error('PDF generation has been moved to frontend for better performance. Use frontend html2pdf.js library instead.');
  }

  /**
   * Generate CV improvement suggestions
   */
  async generateCVSuggestions(cvData, targetRole = null) {
    try {
      const suggestions = [];

      // Check completeness
      if (!cvData.professionalSummary || cvData.professionalSummary.length < 50) {
        suggestions.push({
          type: 'missing',
          category: 'Professional Summary',
          suggestion: 'Add a compelling professional summary to grab recruiters\' attention',
          priority: 'high'
        });
      }

      if (cvData.skills.length < 5) {
        suggestions.push({
          type: 'improvement',
          category: 'Skills',
          suggestion: 'Add more technical skills relevant to your field',
          priority: 'medium'
        });
      }

      if (cvData.projects.length === 0) {
        suggestions.push({
          type: 'missing',
          category: 'Projects',
          suggestion: 'Add personal or professional projects to showcase your abilities',
          priority: 'high'
        });
      }

      if (cvData.experience.length === 0) {
        suggestions.push({
          type: 'missing',
          category: 'Experience',
          suggestion: 'Add internships, part-time work, or volunteer experience',
          priority: 'medium'
        });
      }

      // AI-powered suggestions if available
      if (geminiService.isAvailable() && targetRole) {
        try {
          const aiSuggestions = await this.generateAISuggestions(cvData, targetRole);
          suggestions.push(...aiSuggestions);
        } catch (error) {
          console.error('AI suggestions failed:', error);
        }
      }

      return suggestions;
    } catch (error) {
      console.error('CV suggestions error:', error);
      return [];
    }
  }

  /**
   * Generate AI-powered CV suggestions
   */
  async generateAISuggestions(cvData, targetRole) {
    const prompt = `Analyze this CV for a ${targetRole} position and provide 3-5 specific improvement suggestions:

Skills: ${cvData.skills.join(', ')}
Summary: ${cvData.professionalSummary}
Projects: ${cvData.projects.length}
Experience: ${cvData.experience.length}

Focus on:
- Missing skills for ${targetRole}
- Ways to strengthen the professional summary
- Project presentation improvements
- Industry-specific recommendations

Format each suggestion as: "Category: Specific actionable advice"`;

    const response = await geminiService.generateText(prompt);
    
    // Parse AI response into structured suggestions
    const lines = response.split('\n').filter(line => line.trim().includes(':'));
    return lines.slice(0, 5).map((line, index) => {
      const [category, suggestion] = line.split(':').map(s => s.trim());
      return {
        type: 'ai_suggestion',
        category: category || 'General',
        suggestion: suggestion || line,
        priority: index < 2 ? 'high' : 'medium'
      };
    });
  }
}

module.exports = new CVGeneratorService();
