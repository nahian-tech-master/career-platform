// CV HTML Templates for Frontend Generation

export const generateCVHTML = (cvData, template = 'modern') => {
  switch (template) {
    case 'modern':
      return generateModernTemplate(cvData);
    case 'classic':
      return generateClassicTemplate(cvData);
    case 'creative':
      return generateCreativeTemplate(cvData);
    default:
      return generateModernTemplate(cvData);
  }
};

const generateModernTemplate = (data) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personalInfo.fullName} - CV</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Arial', sans-serif; 
            line-height: 1.6; 
            color: #333; 
            background: #fff;
            font-size: 14px;
        }
        .cv-container { 
            max-width: 800px; 
            margin: 0 auto; 
            padding: 30px 25px; 
        }
        .header { 
            text-align: center; 
            margin-bottom: 25px; 
            border-bottom: 3px solid #2563eb; 
            padding-bottom: 15px; 
        }
        .name { 
            font-size: 2.2em; 
            font-weight: bold; 
            color: #1e40af; 
            margin-bottom: 8px; 
        }
        .contact-info { 
            display: flex; 
            justify-content: center; 
            flex-wrap: wrap; 
            gap: 15px; 
            color: #666; 
            font-size: 0.9em;
        }
        .section { margin-bottom: 20px; }
        .section-title { 
            font-size: 1.3em; 
            font-weight: bold; 
            color: #1e40af; 
            margin-bottom: 12px; 
            border-bottom: 2px solid #e5e7eb; 
            padding-bottom: 4px; 
        }
        .summary { 
            font-size: 1em; 
            line-height: 1.7; 
            color: #4b5563; 
            margin-bottom: 15px; 
            text-align: justify;
        }
        .skills-grid { 
            display: grid; 
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); 
            gap: 8px; 
        }
        .skill-item { 
            background: #f3f4f6; 
            padding: 6px 10px; 
            border-radius: 15px; 
            text-align: center; 
            font-size: 0.85em; 
            color: #374151;
        }
        .experience-item, .project-item { 
            margin-bottom: 15px; 
            padding: 12px; 
            background: #f9fafb; 
            border-left: 4px solid #2563eb; 
            border-radius: 0 6px 6px 0;
        }
        .item-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 6px;
        }
        .item-title { 
            font-size: 1.1em; 
            font-weight: bold; 
            color: #1e40af; 
        }
        .item-subtitle { 
            color: #6b7280; 
            font-size: 0.9em; 
            margin-bottom: 6px; 
        }
        .item-description { 
            color: #4b5563; 
            line-height: 1.6; 
            font-size: 0.9em;
        }
        .date { 
            color: #9ca3af; 
            font-size: 0.85em; 
            font-weight: 500;
            white-space: nowrap;
        }
        .education-item { 
            display: flex; 
            justify-content: space-between; 
            align-items: center; 
            margin-bottom: 8px; 
            padding: 8px 0;
            border-bottom: 1px solid #e5e7eb;
        }
        .technologies {
            margin-top: 6px;
        }
        .tech-tag {
            display: inline-block;
            background: #dbeafe;
            color: #1e40af;
            padding: 2px 6px;
            border-radius: 10px;
            font-size: 0.75em;
            margin-right: 4px;
            margin-top: 2px;
        }
        .footer { 
            text-align: center; 
            margin-top: 30px; 
            color: #9ca3af; 
            font-size: 0.75em; 
            border-top: 1px solid #e5e7eb; 
            padding-top: 15px; 
        }
        
        @media print {
            body { background: white; }
            .cv-container { padding: 15px; }
            .section { page-break-inside: avoid; }
            .experience-item, .project-item { page-break-inside: avoid; }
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
        ${data.skills && data.skills.length > 0 ? `
        <div class="section">
            <div class="section-title">Technical Skills</div>
            <div class="skills-grid">
                ${data.skills.map(skill => `<div class="skill-item">${skill}</div>`).join('')}
            </div>
        </div>
        ` : ''}

        <!-- Experience -->
        ${data.experience && data.experience.length > 0 ? `
        <div class="section">
            <div class="section-title">Professional Experience</div>
            ${data.experience.map(exp => `
                <div class="experience-item">
                    <div class="item-header">
                        <div>
                            <div class="item-title">${exp.title || 'Position'}</div>
                            <div class="item-subtitle">${exp.company || 'Company'}</div>
                        </div>
                        ${exp.startDate ? `<div class="date">${exp.startDate}${exp.endDate ? ` - ${exp.endDate}` : ' - Present'}</div>` : ''}
                    </div>
                    ${exp.description ? `<div class="item-description">${exp.description}</div>` : ''}
                    ${exp.technologies && exp.technologies.length > 0 ? `
                        <div class="technologies">
                            ${exp.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    ` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}

        <!-- Projects -->
        ${data.projects && data.projects.length > 0 ? `
        <div class="section">
            <div class="section-title">Key Projects</div>
            ${data.projects.map(project => `
                <div class="project-item">
                    <div class="item-header">
                        <div class="item-title">${project.title}</div>
                        ${project.startDate || project.endDate ? `
                            <div class="date">${project.startDate ? project.startDate : ''}${project.endDate ? ` - ${project.endDate}` : ''}</div>
                        ` : ''}
                    </div>
                    <div class="item-description">${project.description}</div>
                    ${project.technologies && project.technologies.length > 0 ? `
                        <div class="technologies">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    ` : ''}
                    ${project.url ? `<div style="margin-top: 6px;"><a href="${project.url}" target="_blank" style="color: #2563eb; font-size: 0.85em;">View Project →</a></div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}

        <!-- Education -->
        ${data.education && data.education.length > 0 ? `
        <div class="section">
            <div class="section-title">Education</div>
            ${data.education.map(edu => `
                <div class="education-item">
                    <div>
                        <div class="item-title">${edu.degree || 'Degree'}</div>
                        <div class="item-subtitle">${edu.institution || 'Institution'}${edu.field ? ` • ${edu.field}` : ''}</div>
                    </div>
                    ${edu.graduationYear ? `<div class="date">${edu.graduationYear}</div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}

        <!-- Languages -->
        ${data.languages && data.languages.length > 0 ? `
        <div class="section">
            <div class="section-title">Languages</div>
            <div class="skills-grid">
                ${data.languages.map(lang => `<div class="skill-item">${lang}</div>`).join('')}
            </div>
        </div>
        ` : ''}

        <!-- Footer -->
        <div class="footer">
            CV generated on ${data.generatedAt} • Career Platform
        </div>
    </div>
</body>
</html>`;
};

const generateClassicTemplate = (data) => {
  return generateModernTemplate(data).replace(
    /color: #2563eb/g, 'color: #374151'
  ).replace(
    /border.*solid #2563eb/g, 'border: 2px solid #374151'
  ).replace(
    /#f3f4f6/g, '#f9fafb'
  );
};

const generateCreativeTemplate = (data) => {
  return generateModernTemplate(data).replace(
    /color: #2563eb/g, 'color: #7c3aed'
  ).replace(
    /border.*solid #2563eb/g, 'border: 3px solid #7c3aed'
  ).replace(
    /#f3f4f6/g, '#faf5ff'
  );
};

export const templateOptions = [
  {
    id: 'modern',
    name: 'Modern Professional',
    description: 'Clean, modern design with blue accents',
    features: ['ATS-friendly', 'Professional layout', 'Skill highlighting']
  },
  {
    id: 'classic',
    name: 'Classic Traditional',
    description: 'Traditional format suitable for conservative industries',
    features: ['Traditional layout', 'Conservative design', 'Formal structure']
  },
  {
    id: 'creative',
    name: 'Creative Portfolio',
    description: 'Colorful design perfect for creative professionals',
    features: ['Creative design', 'Portfolio focus', 'Visual appeal']
  }
];
