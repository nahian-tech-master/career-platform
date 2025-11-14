const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiService {
  constructor() {
    if (!process.env.GEMINI_API) {
      console.warn('GEMINI_API not found in environment variables. AI features will use fallback logic.');
      this.genAI = null;
      this.model = null;
    } else {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API);
      this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    }
  }

  isAvailable() {
    return this.model !== null;
  }

  async extractSkillsFromText(text) {
    if (!this.isAvailable()) {
      throw new Error('Gemini API not available');
    }

    const prompt = `
    Analyze the following resume/CV text and extract:
    1. Technical skills (programming languages, frameworks, tools, technologies)
    2. Soft skills (communication, leadership, etc.)
    3. Potential job roles that match this profile

    Format the response as JSON with this structure:
    {
      "skills": [
        {
          "skill": "JavaScript",
          "category": "programming",
          "confidence": 0.9
        }
      ],
      "roles": [
        {
          "role": "Frontend Developer",
          "confidence": 0.8,
          "reasons": ["Has React experience", "Strong in JavaScript"]
        }
      ]
    }

    CV Text:
    ${text}
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      // Try to parse JSON from response
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid JSON response from Gemini');
    } catch (error) {
      console.error('Gemini skill extraction error:', error);
      throw error;
    }
  }

  async generateCareerRoadmap(userProfile, targetRole, timeframe) {
    if (!this.isAvailable()) {
      throw new Error('Gemini API not available');
    }

    const prompt = `
    Create a detailed ${timeframe} career roadmap for someone who wants to become a ${targetRole}.
    
    Current profile:
    - Skills: ${userProfile.skills?.join(', ') || 'None specified'}
    - Experience Level: ${userProfile.experienceLevel || 'Fresher'}
    - Education: ${userProfile.education || 'Not specified'}

    Create a comprehensive roadmap with:
    1. Multiple learning phases (4-6 phases)
    2. Specific skills to learn in each phase
    3. Project recommendations for each phase
    4. Learning resources and estimated time
    5. Key milestones and when to start job applications

    Format as JSON:
    {
      "roadmap": {
        "targetRole": "${targetRole}",
        "totalDuration": "${timeframe}",
        "phases": [
          {
            "phase": "Phase 1 (Weeks 1-4)",
            "title": "Foundation Building",
            "description": "Build core fundamentals",
            "skills": ["HTML", "CSS", "JavaScript"],
            "projects": [
              {
                "title": "Personal Portfolio",
                "description": "Create a responsive portfolio website",
                "difficulty": "Beginner",
                "estimatedHours": 20
              }
            ],
            "resources": [
              {
                "title": "MDN Web Docs",
                "url": "https://developer.mozilla.org",
                "type": "Documentation"
              }
            ],
            "estimatedHours": 40
          }
        ],
        "keyMilestones": [
          "Complete first project by week 4",
          "Start applying for internships by month 4"
        ],
        "totalEstimatedHours": 300
      }
    }
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsedData = JSON.parse(jsonMatch[0]);
        return parsedData.roadmap;
      }
      
      throw new Error('Invalid JSON response from Gemini');
    } catch (error) {
      console.error('Gemini roadmap generation error:', error);
      throw error;
    }
  }

  async generateCareerAdvice(userContext, userMessage) {
    if (!this.isAvailable()) {
      throw new Error('Gemini API not available');
    }

    const prompt = `
    You are a professional career counselor helping a student/job seeker. Provide helpful, actionable career advice.

    User Context:
    - Skills: ${userContext.userSkills?.join(', ') || 'None specified'}
    - Target Role: ${userContext.userRole || 'Not specified'}
    - Experience Level: ${userContext.experienceLevel || 'Fresher'}
    - Name: ${userContext.userName || 'there'}

    User's Question: "${userMessage}"

    Guidelines:
    1. Be encouraging and supportive
    2. Provide specific, actionable advice
    3. Suggest concrete next steps
    4. Reference relevant skills or career paths when appropriate
    5. Keep response concise but comprehensive (max 300 words)
    6. Use a friendly, professional tone
    7. Focus on SDG 8 - decent work and economic growth for youth

    Provide a helpful response:
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini career advice error:', error);
      throw error;
    }
  }

  async analyzeJobMatch(userSkills, jobDescription, jobSkills) {
    if (!this.isAvailable()) {
      throw new Error('Gemini API not available');
    }

    const prompt = `
    Analyze how well a candidate matches a job opportunity.

    Candidate Skills: ${userSkills.join(', ')}
    Job Required Skills: ${jobSkills.join(', ')}
    Job Description: ${jobDescription}

    Provide analysis in JSON format:
    {
      "matchScore": 75,
      "matchedSkills": ["JavaScript", "React"],
      "missingSkills": ["Node.js", "Docker"],
      "strengthAreas": ["Frontend development", "UI/UX"],
      "improvementAreas": ["Backend development", "DevOps"],
      "recommendations": [
        "Focus on learning Node.js for backend development",
        "Get familiar with Docker for containerization"
      ],
      "readinessLevel": "Good match with some skill gaps to fill"
    }
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid JSON response from Gemini');
    } catch (error) {
      console.error('Gemini job match analysis error:', error);
      throw error;
    }
  }

  async generateCVImprovement(cvText, targetRole) {
    if (!this.isAvailable()) {
      throw new Error('Gemini API not available');
    }

    const prompt = `
    Analyze this CV/Resume and provide specific improvement suggestions for a ${targetRole} position.

    CV Text:
    ${cvText}

    Provide feedback in JSON format:
    {
      "overallScore": 7,
      "strengths": [
        "Strong technical skills in relevant technologies",
        "Good project experience"
      ],
      "improvements": [
        "Add more quantifiable achievements (e.g., 'Improved performance by 30%')",
        "Include more relevant keywords for ${targetRole}",
        "Strengthen the professional summary"
      ],
      "suggestedKeywords": ["React", "JavaScript", "API development"],
      "missingSkills": ["Node.js", "Testing frameworks"],
      "recommendedSections": [
        "Add a 'Key Achievements' section",
        "Include relevant certifications"
      ]
    }
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid JSON response from Gemini');
    } catch (error) {
      console.error('Gemini CV improvement error:', error);
      throw error;
    }
  }

  async generateInterviewQuestions(targetRole, userSkills) {
    if (!this.isAvailable()) {
      throw new Error('Gemini API not available');
    }

    const prompt = `
    Generate relevant interview questions for a ${targetRole} position.
    Consider the candidate has these skills: ${userSkills.join(', ')}

    Provide questions in JSON format:
    {
      "technicalQuestions": [
        {
          "question": "How would you optimize a React application's performance?",
          "category": "React",
          "difficulty": "Intermediate",
          "hint": "Consider memoization, lazy loading, and component optimization"
        }
      ],
      "behavioralQuestions": [
        {
          "question": "Tell me about a challenging project you worked on",
          "purpose": "Assess problem-solving and communication skills",
          "starMethod": true
        }
      ],
      "codeChallenge": {
        "problem": "Build a simple todo application with React",
        "skills": ["React", "JavaScript", "State Management"],
        "timeLimit": "45 minutes"
      }
    }
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const responseText = response.text();
      
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid JSON response from Gemini');
    } catch (error) {
      console.error('Gemini interview questions error:', error);
      throw error;
    }
  }
}

module.exports = new GeminiService();
