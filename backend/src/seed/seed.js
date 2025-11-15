require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Job = require('../models/Job');
const Resource = require('../models/Resource');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sdg8_career';

const jobs = [
  // Web Development
  {
    title: "Frontend Developer Intern",
    company: "TechSoft Ltd",
    location: "Dhaka",
    requiredSkills: ["HTML", "CSS", "JavaScript", "React"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Work on user-facing UI components and assist senior devs."
  },
  {
    title: "Junior Web Developer",
    company: "WebGen Bangladesh",
    location: "Chittagong",
    requiredSkills: ["HTML", "CSS", "JavaScript", "Node.js"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Build simple web apps and maintain company websites."
  },
  {
    title: "Backend Developer Intern",
    company: "SoftLab IT",
    location: "Dhaka",
    requiredSkills: ["Node.js", "Express.js", "MongoDB"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Work on API endpoints and backend utilities."
  },
  {
    title: "Junior Laravel Developer",
    company: "CodeCraft BD",
    location: "Dhaka",
    requiredSkills: ["PHP", "Laravel", "MySQL"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Maintain Laravel apps and write new features."
  },
  {
    title: "WordPress Developer",
    company: "SiteBuild Pro",
    location: "Dhaka",
    requiredSkills: ["WordPress", "PHP", "Elementor"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Build and maintain WordPress sites."
  },
  {
    title: "Full Stack Developer",
    company: "NextGen Tech",
    location: "Dhaka",
    requiredSkills: ["React", "Node.js", "MongoDB", "JavaScript"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Develop complete web applications from frontend to backend."
  },
  {
    title: "Vue.js Developer",
    company: "WebFlow Solutions",
    location: "Remote",
    requiredSkills: ["Vue.js", "JavaScript", "CSS"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Build interactive web interfaces using Vue.js framework."
  },

  // Mobile Development
  {
    title: "Mobile App Developer Intern",
    company: "Appify BD",
    location: "Dhaka",
    requiredSkills: ["Flutter", "Dart", "Firebase"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Help build cross-platform mobile apps."
  },
  {
    title: "React Native Developer",
    company: "MobileFirst Apps",
    location: "Remote",
    requiredSkills: ["React Native", "JavaScript", "Firebase"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Develop mobile apps for iOS and Android platforms."
  },
  {
    title: "iOS Developer",
    company: "Apple Dev Studio",
    location: "Dhaka",
    requiredSkills: ["Swift", "iOS Development", "Xcode"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Create native iOS applications."
  },
  {
    title: "Android Developer",
    company: "Google Play Partners",
    location: "Dhaka",
    requiredSkills: ["Kotlin", "Android Studio", "Java"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Develop Android applications using Kotlin."
  },

  // Data & Analytics
  {
    title: "Junior Data Analyst",
    company: "BD Analytics",
    location: "Dhaka",
    requiredSkills: ["Python", "Pandas", "Excel", "Data Visualization"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Process data and create basic dashboards."
  },
  {
    title: "Data Entry Assistant",
    company: "Smart Data Corp",
    location: "Remote",
    requiredSkills: ["MS Excel", "Typing", "Basic English"],
    recommendedExperience: "Fresher",
    jobType: "Part-time",
    description: "Collect and input structured data into spreadsheets."
  },
  {
    title: "Business Intelligence Analyst",
    company: "BI Solutions Ltd",
    location: "Dhaka",
    requiredSkills: ["Power BI", "SQL", "Excel", "Data Analysis"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Create reports and dashboards for business insights."
  },
  {
    title: "Data Scientist Intern",
    company: "DataMind AI",
    location: "Remote",
    requiredSkills: ["Python", "Machine Learning", "Statistics"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Work on machine learning models and data analysis."
  },

  // Design
  {
    title: "Graphic Design Intern",
    company: "PixelWave Studio",
    location: "Dhaka",
    requiredSkills: ["Photoshop", "Illustrator"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Assist with social media creatives and client projects."
  },
  {
    title: "UI/UX Designer Intern",
    company: "DesignCraft",
    location: "Dhaka",
    requiredSkills: ["Figma", "Wireframing", "Prototyping"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Create wireframes and simple prototypes."
  },
  {
    title: "Web Designer",
    company: "Creative Hub",
    location: "Dhaka",
    requiredSkills: ["Figma", "Adobe XD", "UI Design"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Design beautiful and functional websites."
  },
  {
    title: "Motion Graphics Designer",
    company: "Animation Studios",
    location: "Dhaka",
    requiredSkills: ["After Effects", "Cinema 4D", "Animation"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Create engaging motion graphics and animations."
  },

  // Marketing & Content
  {
    title: "Digital Marketing Assistant",
    company: "MarketBoost BD",
    location: "Remote",
    requiredSkills: ["SEO", "Content Writing", "Social Media"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Support campaigns and manage basic SEO tasks."
  },
  {
    title: "Content Writer (Remote)",
    company: "WriteHub",
    location: "Remote",
    requiredSkills: ["Writing", "Research", "SEO"],
    recommendedExperience: "Fresher",
    jobType: "Freelance",
    description: "Write articles and blog posts for company clients."
  },
  {
    title: "Social Media Manager",
    company: "Brandify Agency",
    location: "Remote",
    requiredSkills: ["Social Media", "Canva", "Copywriting"],
    recommendedExperience: "Fresher",
    jobType: "Part-time",
    description: "Schedule posts and design simple creatives."
  },
  {
    title: "Email Marketing Specialist",
    company: "MarketPro BD",
    location: "Remote",
    requiredSkills: ["Email Marketing", "Mailchimp", "Copywriting"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Create and manage email marketing campaigns."
  },
  {
    title: "SEO Specialist",
    company: "SEO Masters",
    location: "Remote",
    requiredSkills: ["SEO", "Google Analytics", "Keyword Research"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Optimize websites for search engines."
  },

  // Video & Media
  {
    title: "Video Editor Intern",
    company: "MediaFlex Digital",
    location: "Chittagong",
    requiredSkills: ["Premiere Pro", "After Effects"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Edit video clips for social channels."
  },
  {
    title: "Content Creator",
    company: "CreativeFlow",
    location: "Remote",
    requiredSkills: ["Video Production", "Photography", "Editing"],
    recommendedExperience: "Fresher",
    jobType: "Freelance",
    description: "Create engaging multimedia content."
  },

  // QA & Testing
  {
    title: "Junior QA Tester",
    company: "TestLabs BD",
    location: "Dhaka",
    requiredSkills: ["Manual Testing", "Bug Reporting"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Execute test cases and report bugs."
  },
  {
    title: "Automation QA Engineer",
    company: "TestAutomation Pro",
    location: "Dhaka",
    requiredSkills: ["Selenium", "Python", "Test Automation"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Automate testing processes using Selenium."
  },

  // AI & Machine Learning
  {
    title: "AI/ML Research Intern",
    company: "AI Lab Bangladesh",
    location: "Dhaka",
    requiredSkills: ["Python", "NumPy", "TensorFlow", "Machine Learning"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Assist with experiments and dataset prep."
  },
  {
    title: "Deep Learning Engineer",
    company: "AI Innovations",
    location: "Dhaka",
    requiredSkills: ["Python", "TensorFlow", "PyTorch", "Deep Learning"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Develop deep learning models for various applications."
  },

  // Security & DevOps
  {
    title: "Cybersecurity Analyst Trainee",
    company: "SecureTech BD",
    location: "Dhaka",
    requiredSkills: ["Networking", "Security Basics", "Linux"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Learn and assist in basic security checks."
  },
  {
    title: "DevOps Engineer",
    company: "CloudOps Solutions",
    location: "Remote",
    requiredSkills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Manage cloud infrastructure and deployment pipelines."
  },
  {
    title: "Cloud Engineer",
    company: "AWS Partners",
    location: "Remote",
    requiredSkills: ["AWS", "Azure", "Cloud Architecture"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Design and manage cloud solutions."
  },

  // Support & Operations
  {
    title: "Customer Support Executive",
    company: "HelpDesk BD",
    location: "Remote",
    requiredSkills: ["Communication", "Email Support"],
    recommendedExperience: "Fresher",
    jobType: "Full-time",
    description: "Handle customer queries via email/chat."
  },
  {
    title: "IT Support Technician",
    company: "Global Tech Care",
    location: "Chittagong",
    requiredSkills: ["Networking", "Hardware Basics", "Troubleshooting"],
    recommendedExperience: "Fresher",
    jobType: "Full-time",
    description: "Provide first-line hardware and network support."
  },
  {
    title: "Technical Support Engineer",
    company: "TechSupport Plus",
    location: "Remote",
    requiredSkills: ["Technical Support", "Troubleshooting", "Communication"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Provide technical support to customers."
  },

  // Finance & Admin
  {
    title: "Junior Accountant",
    company: "FinancePro Ltd",
    location: "Dhaka",
    requiredSkills: ["Excel", "Bookkeeping", "Financial Reporting"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Assist with bookkeeping and monthly reports."
  },
  {
    title: "Finance Analyst",
    company: "FinanceHub BD",
    location: "Dhaka",
    requiredSkills: ["Excel", "Financial Analysis", "Accounting"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Analyze financial data and prepare reports."
  },

  // Database & Backend
  {
    title: "Database Administrator",
    company: "DataCore Solutions",
    location: "Dhaka",
    requiredSkills: ["SQL", "MySQL", "Database Management"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Manage and optimize databases."
  },
  {
    title: "Python Developer",
    company: "PythonWorks",
    location: "Remote",
    requiredSkills: ["Python", "Django", "Flask"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Develop backend applications using Python."
  }
];

const resources = [
  // Web Development - Frontend
  {
    title: "HTML & CSS Full Course",
    platform: "YouTube",
    url: "https://youtu.be/UB1O30fR-EE",
    relatedSkills: ["HTML", "CSS"],
    cost: "Free"
  },
  {
    title: "JavaScript for Beginners",
    platform: "Udemy",
    url: "https://www.udemy.com/course/javascript-for-beginners",
    relatedSkills: ["JavaScript"],
    cost: "Paid"
  },
  {
    title: "React Crash Course",
    platform: "YouTube",
    url: "https://youtu.be/w7ejDZ8SWv8",
    relatedSkills: ["React", "JavaScript"],
    cost: "Free"
  },
  {
    title: "Vue.js Complete Guide",
    platform: "Udemy",
    url: "https://www.udemy.com/course/vuejs-complete-guide",
    relatedSkills: ["Vue.js", "JavaScript"],
    cost: "Paid"
  },
  {
    title: "Advanced CSS & SASS",
    platform: "Udemy",
    url: "https://www.udemy.com/course/advanced-css-and-sass",
    relatedSkills: ["CSS", "SASS"],
    cost: "Paid"
  },

  // Web Development - Backend
  {
    title: "Node.js Basics",
    platform: "Coursera",
    url: "https://www.coursera.org/learn/nodejs-basics",
    relatedSkills: ["Node.js"],
    cost: "Paid"
  },
  {
    title: "Express.js Tutorial",
    platform: "YouTube",
    url: "https://youtu.be/L72fhGm1tfE",
    relatedSkills: ["Express.js", "Node.js"],
    cost: "Free"
  },
  {
    title: "Laravel 10 Beginner Course",
    platform: "YouTube",
    url: "https://youtu.be/ImtZ5yENzgE",
    relatedSkills: ["Laravel", "PHP"],
    cost: "Free"
  },
  {
    title: "Django for Beginners",
    platform: "Udemy",
    url: "https://www.udemy.com/course/django-for-beginners",
    relatedSkills: ["Django", "Python"],
    cost: "Paid"
  },
  {
    title: "MongoDB Complete Guide",
    platform: "Udemy",
    url: "https://www.udemy.com/course/mongodb-the-complete-developers-guide",
    relatedSkills: ["MongoDB", "NoSQL"],
    cost: "Paid"
  },
  {
    title: "RESTful API Design",
    platform: "YouTube",
    url: "https://youtu.be/SLwpqD8n3d0",
    relatedSkills: ["API Design", "REST"],
    cost: "Free"
  },

  // Mobile Development
  {
    title: "Flutter Full Course",
    platform: "YouTube",
    url: "https://youtu.be/VPvVD8t02U8",
    relatedSkills: ["Flutter", "Dart"],
    cost: "Free"
  },
  {
    title: "React Native Masterclass",
    platform: "Udemy",
    url: "https://www.udemy.com/course/react-native-the-practical-guide",
    relatedSkills: ["React Native", "JavaScript"],
    cost: "Paid"
  },
  {
    title: "Swift for iOS Development",
    platform: "Udemy",
    url: "https://www.udemy.com/course/ios-13-app-development-bootcamp",
    relatedSkills: ["Swift", "iOS Development"],
    cost: "Paid"
  },
  {
    title: "Kotlin Android Development",
    platform: "Udemy",
    url: "https://www.udemy.com/course/the-complete-kotlin-course",
    relatedSkills: ["Kotlin", "Android"],
    cost: "Paid"
  },
  {
    title: "Firebase Crash Course",
    platform: "YouTube",
    url: "https://youtu.be/9kRgVxULbag",
    relatedSkills: ["Firebase"],
    cost: "Free"
  },

  // Python & Data Science
  {
    title: "Python for Data Analysis",
    platform: "Coursera",
    url: "https://www.coursera.org/learn/python-data-analysis",
    relatedSkills: ["Python", "Pandas"],
    cost: "Paid"
  },
  {
    title: "Python Basics for Everyone",
    platform: "YouTube",
    url: "https://youtu.be/rfscVS0vtik",
    relatedSkills: ["Python"],
    cost: "Free"
  },
  {
    title: "NumPy & Pandas Tutorial",
    platform: "YouTube",
    url: "https://youtu.be/r-uOLxkrihE",
    relatedSkills: ["NumPy", "Pandas"],
    cost: "Free"
  },
  {
    title: "Data Visualization with Matplotlib",
    platform: "Udemy",
    url: "https://www.udemy.com/course/data-visualization-with-python",
    relatedSkills: ["Data Visualization", "Python"],
    cost: "Paid"
  },

  // Machine Learning & AI
  {
    title: "Machine Learning Crash Course",
    platform: "Google",
    url: "https://developers.google.com/machine-learning/crash-course",
    relatedSkills: ["Machine Learning", "TensorFlow"],
    cost: "Free"
  },
  {
    title: "TensorFlow for Deep Learning",
    platform: "Udemy",
    url: "https://www.udemy.com/course/tensorflow-developer-certificate-exam",
    relatedSkills: ["TensorFlow", "Deep Learning"],
    cost: "Paid"
  },
  {
    title: "PyTorch Fundamentals",
    platform: "YouTube",
    url: "https://youtu.be/V_xro1bcAuA",
    relatedSkills: ["PyTorch", "Deep Learning"],
    cost: "Free"
  },
  {
    title: "Natural Language Processing",
    platform: "Coursera",
    url: "https://www.coursera.org/learn/natural-language-processing",
    relatedSkills: ["NLP", "Machine Learning"],
    cost: "Paid"
  },

  // Design & UI/UX
  {
    title: "Figma UI/UX Tutorial",
    platform: "YouTube",
    url: "https://youtu.be/FTFaQWZBqQ8",
    relatedSkills: ["Figma", "UI/UX"],
    cost: "Free"
  },
  {
    title: "Adobe XD Complete Course",
    platform: "Udemy",
    url: "https://www.udemy.com/course/adobe-xd-ui-ux-design",
    relatedSkills: ["Adobe XD", "UI/UX"],
    cost: "Paid"
  },
  {
    title: "Photoshop for Beginners",
    platform: "Udemy",
    url: "https://www.udemy.com/course/photoshop-beginner-course/",
    relatedSkills: ["Photoshop"],
    cost: "Paid"
  },
  {
    title: "Illustrator Essentials",
    platform: "YouTube",
    url: "https://youtu.be/Ib8UBwu3yGA",
    relatedSkills: ["Illustrator"],
    cost: "Free"
  },
  {
    title: "Web Design Fundamentals",
    platform: "Udemy",
    url: "https://www.udemy.com/course/web-design-secrets",
    relatedSkills: ["Web Design", "UI Design"],
    cost: "Paid"
  },

  // Marketing & Content
  {
    title: "Basics of Digital Marketing",
    platform: "Google Digital Garage",
    url: "https://learndigital.withgoogle.com/digitalgarage",
    relatedSkills: ["Digital Marketing"],
    cost: "Free"
  },
  {
    title: "SEO Complete Guide",
    platform: "YouTube",
    url: "https://youtu.be/gsZXE8H3yQ0",
    relatedSkills: ["SEO"],
    cost: "Free"
  },
  {
    title: "Content Writing Masterclass",
    platform: "YouTube",
    url: "https://youtu.be/F3TgzPBlWgA",
    relatedSkills: ["Content Writing"],
    cost: "Free"
  },
  {
    title: "Social Media Marketing Strategy",
    platform: "Udemy",
    url: "https://www.udemy.com/course/social-media-marketing",
    relatedSkills: ["Social Media", "Marketing"],
    cost: "Paid"
  },
  {
    title: "Email Marketing Mastery",
    platform: "Udemy",
    url: "https://www.udemy.com/course/email-marketing-mastery",
    relatedSkills: ["Email Marketing", "Mailchimp"],
    cost: "Paid"
  },
  {
    title: "Canva for Beginners",
    platform: "YouTube",
    url: "https://youtu.be/QbnANdFMIW0",
    relatedSkills: ["Canva"],
    cost: "Free"
  },

  // Database & SQL
  {
    title: "SQL for Beginners",
    platform: "YouTube",
    url: "https://youtu.be/9Pzj7Aj25lw",
    relatedSkills: ["SQL", "Database"],
    cost: "Free"
  },
  {
    title: "MySQL Complete Tutorial",
    platform: "Udemy",
    url: "https://www.udemy.com/course/mysql-complete-tutorial",
    relatedSkills: ["MySQL", "SQL"],
    cost: "Paid"
  },
  {
    title: "PostgreSQL Mastery",
    platform: "Udemy",
    url: "https://www.udemy.com/course/postgresql-complete-guide",
    relatedSkills: ["PostgreSQL", "SQL"],
    cost: "Paid"
  },

  // DevOps & Cloud
  {
    title: "Docker & Kubernetes",
    platform: "Udemy",
    url: "https://www.udemy.com/course/docker-kubernetes-complete-guide",
    relatedSkills: ["Docker", "Kubernetes"],
    cost: "Paid"
  },
  {
    title: "AWS for Beginners",
    platform: "YouTube",
    url: "https://youtu.be/k1RI5locZKQ",
    relatedSkills: ["AWS", "Cloud"],
    cost: "Free"
  },
  {
    title: "Azure Cloud Services",
    platform: "Udemy",
    url: "https://www.udemy.com/course/azure-cloud-services",
    relatedSkills: ["Azure", "Cloud"],
    cost: "Paid"
  },
  {
    title: "CI/CD Pipeline Setup",
    platform: "YouTube",
    url: "https://youtu.be/scEDHp3ktac",
    relatedSkills: ["CI/CD", "DevOps"],
    cost: "Free"
  },

  // Security & Linux
  {
    title: "Linux Basics Crash Course",
    platform: "YouTube",
    url: "https://youtu.be/IVquJh3DXUA",
    relatedSkills: ["Linux"],
    cost: "Free"
  },
  {
    title: "Cybersecurity Essentials",
    platform: "Cisco Networking Academy",
    url: "https://www.netacad.com/courses/cybersecurity",
    relatedSkills: ["Cybersecurity"],
    cost: "Free"
  },
  {
    title: "Ethical Hacking Basics",
    platform: "Udemy",
    url: "https://www.udemy.com/course/ethical-hacking-basics",
    relatedSkills: ["Ethical Hacking", "Security"],
    cost: "Paid"
  },
  {
    title: "Network Security Fundamentals",
    platform: "Coursera",
    url: "https://www.coursera.org/learn/network-security",
    relatedSkills: ["Networking", "Security"],
    cost: "Paid"
  },

  // Testing & QA
  {
    title: "Manual Software Testing Full Course",
    platform: "YouTube",
    url: "https://youtu.be/08i-vlX2Y3Q",
    relatedSkills: ["QA Testing"],
    cost: "Free"
  },
  {
    title: "Selenium WebDriver Automation",
    platform: "Udemy",
    url: "https://www.udemy.com/course/selenium-webdriver-with-python",
    relatedSkills: ["Selenium", "Test Automation"],
    cost: "Paid"
  },
  {
    title: "Postman API Testing",
    platform: "YouTube",
    url: "https://youtu.be/VywxIQ2ZXw4",
    relatedSkills: ["API Testing", "Postman"],
    cost: "Free"
  },

  // Data Analysis & BI
  {
    title: "Excel from Beginner to Advanced",
    platform: "YouTube",
    url: "https://youtu.be/rwbho0CgEAE",
    relatedSkills: ["MS Excel"],
    cost: "Free"
  },
  {
    title: "Power BI Complete Course",
    platform: "Udemy",
    url: "https://www.udemy.com/course/power-bi-complete-course",
    relatedSkills: ["Power BI", "Data Analysis"],
    cost: "Paid"
  },
  {
    title: "Tableau for Data Visualization",
    platform: "Udemy",
    url: "https://www.udemy.com/course/tableau-for-data-visualization",
    relatedSkills: ["Tableau", "Data Visualization"],
    cost: "Paid"
  },

  // Video & Animation
  {
    title: "Premiere Pro Video Editing",
    platform: "YouTube",
    url: "https://youtu.be/a7t_-PbVYOE",
    relatedSkills: ["Premiere Pro", "Video Editing"],
    cost: "Free"
  },
  {
    title: "After Effects Animation",
    platform: "Udemy",
    url: "https://www.udemy.com/course/after-effects-complete-course",
    relatedSkills: ["After Effects", "Animation"],
    cost: "Paid"
  },
  {
    title: "Cinema 4D 3D Animation",
    platform: "Udemy",
    url: "https://www.udemy.com/course/cinema-4d-complete-guide",
    relatedSkills: ["Cinema 4D", "3D Animation"],
    cost: "Paid"
  }
];

async function seed() {
  try {
    await connectDB(MONGO_URI);

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Job.deleteMany({});
    await Resource.deleteMany({});

    console.log('Creating users...');
    const salt = await bcrypt.genSalt(10);
    const adminHash = await bcrypt.hash('AdminPass123', salt);
    const userHash = await bcrypt.hash('Password123', salt);

    const admin = new User({
      fullName: 'Admin User',
      email: 'admin@example.com',
      passwordHash: adminHash,
      role: 'admin',
      experienceLevel: 'Senior',
      preferredTrack: 'Management',
      skills: ['management','communication']
    });

    const sampleUser = new User({
      fullName: 'Talha Example',
      email: 'talha@example.com',
      passwordHash: userHash,
      education: 'BSc CSE',
      educationDetails: {
        degree: 'BSc',
        institution: 'IIUC',
        field: 'Computer Science',
        graduationYear: '2024',
        gpa: '3.8'
      },
      department: 'CSE',
      experienceLevel: 'Fresher',
      preferredTrack: 'Web Development',
      skills: ['HTML','CSS','JavaScript']
    });

    await admin.save();
    await sampleUser.save();

    console.log('Seeding jobs...');
    await Job.insertMany(jobs);

    console.log('Seeding resources...');
    await Resource.insertMany(resources);

    console.log('Seed completed successfully.');
    console.log('Admin user -> email: admin@example.com password: AdminPass123');
    console.log('Sample user -> email: talha@example.com password: Password123');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();