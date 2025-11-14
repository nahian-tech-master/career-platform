# Part 2 API Documentation - AI-Powered Career Platform

## Overview
Part 2 extends the career platform with AI-powered features for skill extraction, career roadmap generation, and an intelligent career assistant bot. Now enhanced with **Gemini AI** for superior natural language processing and personalized responses.

## New Dependencies
- `multer`: File upload handling
- `pdf-parse`: PDF text extraction
- `natural`: Natural Language Processing (fallback)
- `axios`: HTTP client
- `uuid`: Unique identifier generation
- `@google/generative-ai`: Gemini AI integration

## Environment Variables
Make sure to set the following environment variable:
```bash
GEMINI_API=your_gemini_api_key_here
```

## AI Integration
The platform now uses **Gemini Pro** for enhanced AI capabilities:
- **Smart Skill Extraction**: More accurate skill detection from CVs
- **Personalized Roadmaps**: Custom learning paths based on user profile
- **Natural Conversations**: Human-like career advice and guidance
- **Job Match Analysis**: Detailed compatibility assessment
- **CV Improvement**: Professional enhancement suggestions
- **Interview Preparation**: Tailored questions and practice scenarios

All AI features include fallback logic when Gemini API is unavailable.

## API Endpoints

### 1. Skill Extraction APIs

#### Extract Skills from CV
```
POST /api/skills/extract-cv
Content-Type: multipart/form-data
Authorization: Bearer <token>

Body: {
  cv: <PDF or text file>
}

Response: {
  success: true,
  data: {
    extractedSkills: [
      {
        skill: "JavaScript",
        confidence: 0.85,
        category: "programming",
        frequency: 3
      }
    ],
    extractedRoles: [
      {
        role: "Frontend Developer",
        confidence: 0.9,
        keywords: ["frontend", "react"]
      }
    ],
    metadata: {
      textLength: 1500,
      processingTime: 245,
      method: "NLP"
    }
  }
}
```

#### Extract Skills from Profile Text
```
POST /api/skills/extract-profile
Authorization: Bearer <token>

Body: {
  profileText: "I am a software developer with experience in React, Node.js..."
}

Response: Similar to extract-cv
```

#### Verify Extracted Skills
```
POST /api/skills/verify
Authorization: Bearer <token>

Body: {
  verifiedSkills: ["JavaScript", "React"],
  rejectedSkills: ["Python"]
}

Response: {
  success: true,
  data: {
    verifiedSkills: ["JavaScript", "React"],
    totalSkills: ["HTML", "CSS", "JavaScript", "React"],
    extractedSkills: [...]
  }
}
```

#### Get Skill Suggestions
```
GET /api/skills/suggestions?targetRole=Frontend Developer
Authorization: Bearer <token>

Response: {
  success: true,
  data: {
    targetRole: "Frontend Developer",
    suggestedSkills: ["HTML", "CSS", "JavaScript", "React", "Vue", "Angular"],
    description: "Key skills typically required for Frontend Developer roles"
  }
}
```

### 2. Career Roadmap APIs

#### Generate Career Roadmap
```
POST /api/roadmap/generate
Authorization: Bearer <token>

Body: {
  targetRole: "Frontend Developer",
  timeframe: "6 months",
  learningHoursPerWeek: 10
}

Response: {
  success: true,
  data: {
    _id: "roadmap_id",
    targetRole: "Frontend Developer",
    phases: [
      {
        phase: "Week 1-4",
        title: "Web Fundamentals",
        description: "Master HTML, CSS, and JavaScript basics",
        topics: ["HTML5", "CSS3", "JavaScript"],
        projects: [
          {
            title: "Personal Portfolio",
            description: "Build a responsive portfolio website",
            difficulty: "Beginner"
          }
        ],
        resources: [
          {
            title: "MDN Web Docs",
            url: "https://developer.mozilla.org",
            type: "Documentation"
          }
        ],
        estimatedHours: 40,
        isCompleted: false
      }
    ],
    progress: {
      completedPhases: 0,
      totalPhases: 5
    }
  }
}
```

#### Get User Roadmaps
```
GET /api/roadmap
Authorization: Bearer <token>

Response: {
  success: true,
  data: [roadmap1, roadmap2, ...]
}
```

#### Update Roadmap Progress
```
PUT /api/roadmap/:roadmapId/progress
Authorization: Bearer <token>

Body: {
  phaseIndex: 0,
  isCompleted: true
}

Response: {
  success: true,
  data: {updated roadmap}
}
```

#### Analyze Skill Gaps
```
POST /api/roadmap/analyze-gaps
Authorization: Bearer <token>

Body: {
  jobSkills: ["React", "Node.js", "MongoDB", "Docker"]
}

Response: {
  success: true,
  data: {
    matchPercentage: 75,
    matchedSkills: ["React", "Node.js"],
    missingSkills: ["MongoDB", "Docker"],
    totalRequired: 4,
    recommendations: [
      {
        title: "MongoDB Tutorial",
        url: "https://university.mongodb.com",
        type: "Course"
      }
    ]
  }
}
```

### 3. AI Assistant APIs (Gemini-Powered)

#### Analyze Job Match
```
POST /api/ai/analyze-job-match
Authorization: Bearer <token>

Body: {
  jobId: "job_id_here",
  jobDescription: "Optional detailed job description"
}

Response: {
  success: true,
  data: {
    jobTitle: "Frontend Developer",
    company: "Tech Corp",
    analysis: {
      matchScore: 85,
      matchedSkills: ["JavaScript", "React"],
      missingSkills: ["TypeScript", "Node.js"],
      strengthAreas: ["Frontend development", "UI/UX"],
      improvementAreas: ["Backend development", "Testing"],
      recommendations: [
        "Focus on learning TypeScript for better code quality",
        "Get familiar with Node.js for full-stack development"
      ],
      readinessLevel: "Strong match with minor skill gaps"
    }
  }
}
```

#### Get CV Improvement Suggestions
```
POST /api/ai/cv-improvement
Authorization: Bearer <token>

Body: {
  targetRole: "Frontend Developer"
}

Response: {
  success: true,
  data: {
    targetRole: "Frontend Developer",
    suggestions: {
      overallScore: 7,
      strengths: [
        "Strong technical skills in relevant technologies",
        "Good project experience"
      ],
      improvements: [
        "Add more quantifiable achievements",
        "Include relevant keywords for Frontend Developer",
        "Strengthen the professional summary"
      ],
      suggestedKeywords: ["React", "JavaScript", "Responsive Design"],
      missingSkills: ["TypeScript", "Testing frameworks"],
      recommendedSections: [
        "Add a 'Key Achievements' section",
        "Include relevant certifications"
      ]
    }
  }
}
```

#### Generate Interview Questions
```
POST /api/ai/interview-questions
Authorization: Bearer <token>

Body: {
  targetRole: "Frontend Developer"
}

Response: {
  success: true,
  data: {
    targetRole: "Frontend Developer",
    questions: {
      technicalQuestions: [
        {
          question: "How would you optimize a React application's performance?",
          category: "React",
          difficulty: "Intermediate",
          hint: "Consider memoization, lazy loading, and component optimization"
        }
      ],
      behavioralQuestions: [
        {
          question: "Tell me about a challenging project you worked on",
          purpose: "Assess problem-solving and communication skills",
          starMethod: true
        }
      ],
      codeChallenge: {
        problem: "Build a simple todo application with React",
        skills: ["React", "JavaScript", "State Management"],
        timeLimit: "45 minutes"
      }
    }
  }
}
```

#### Get AI Service Status
```
GET /api/ai/status
Authorization: Bearer <token>

Response: {
  success: true,
  data: {
    geminiAvailable: true,
    services: {
      skillExtraction: true,
      roadmapGeneration: true,
      careerAdvice: true,
      jobAnalysis: true,
      cvImprovement: true,
      interviewQuestions: true
    },
    message: "All AI services are available"
  }
}
```

### 4. CareerBot APIs

#### Send Message to CareerBot
```
POST /api/career-bot/message
Authorization: Bearer <token>

Body: {
  message: "What career path should I choose?",
  sessionId: "optional_session_id"
}

Response: {
  success: true,
  data: {
    response: "Based on your skills in JavaScript and React, I'd recommend...",
    sessionId: "user123_abc12345",
    timestamp: "2024-11-15T08:30:00.000Z"
  }
}
```

#### Get Chat Sessions
```
GET /api/career-bot/sessions
Authorization: Bearer <token>

Response: {
  success: true,
  data: [
    {
      sessionId: "user123_abc12345",
      title: "Career Chat",
      lastActivity: "2024-11-15T08:30:00.000Z",
      messageCount: 6,
      lastMessage: "Based on your skills..."
    }
  ]
}
```

#### Get Help Topics
```
GET /api/career-bot/help-topics
Authorization: Bearer <token>

Response: {
  success: true,
  data: [
    {
      id: "career_guidance",
      title: "Career Guidance",
      description: "Find the right career path based on your skills",
      sampleQuestions: [
        "What career path suits my skills?",
        "Which roles should I consider?"
      ]
    }
  ]
}
```

## Enhanced User Model

The User model now includes Part 2 fields:

```javascript
{
  // Existing fields...
  
  // Part 2 enhancements
  extractedSkills: [{
    skill: String,
    confidence: Number,
    source: "CV" | "Profile" | "Manual",
    verified: Boolean
  }],
  careerGoals: {
    targetRole: String,
    targetCompanies: [String],
    timeframe: String,
    learningHoursPerWeek: Number
  },
  cvFileData: {
    filename: String,
    uploadDate: Date,
    extractionStatus: "pending" | "completed" | "failed"
  }
}
```

## New Data Models

### CareerRoadmap
- Stores personalized learning roadmaps
- Tracks progress through phases
- Links to user and target role

### ChatSession
- Manages CareerBot conversations
- Stores message history
- Maintains conversation context

## Key Features Implemented

### 1. Smart Skill Extraction ✅
- PDF and text file upload support
- NLP-based skill identification
- Role detection from CV content
- Confidence scoring system

### 2. Intelligent Job Matching ✅
- Enhanced matching algorithm
- Detailed match reasoning
- Missing skills identification
- Experience level alignment

### 3. Skill Gap Analysis ✅
- Compare user skills vs job requirements
- Generate learning recommendations
- Calculate match percentages

### 4. AI-Generated Career Roadmap ✅
- Template-based roadmap generation
- Customized learning phases
- Project recommendations
- Resource suggestions
- Progress tracking

### 5. CareerBot Assistant ✅
- Natural language conversation
- Context-aware responses
- Career guidance and advice
- Interview preparation help
- Learning resource recommendations

## Installation & Setup

1. Install new dependencies:
```bash
cd backend
npm install
```

2. The new endpoints will be available at:
- Skill Extraction: `/api/skills/*`
- Career Roadmap: `/api/roadmap/*`
- CareerBot: `/api/career-bot/*`

3. File upload limits:
- Maximum file size: 5MB
- Supported formats: PDF, TXT

## Security & Validation

- All endpoints require authentication
- File upload validation (type and size)
- Input sanitization for text processing
- Rate limiting recommended for AI features

## Testing

Example test requests are provided in the documentation above. Use tools like Postman or curl to test the endpoints.

## Future Enhancements

- Integration with external AI APIs (OpenAI, etc.)
- Advanced NLP models for better skill extraction
- Personalized learning recommendations
- Career progress analytics
- Multi-language support
