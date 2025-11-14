require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Job = require('../models/Job');
const Resource = require('../models/Resource');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sdg8_career';

const jobs = [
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
    title: "Data Entry Assistant",
    company: "Smart Data Corp",
    location: "Remote",
    requiredSkills: ["MS Excel", "Typing", "Basic English"],
    recommendedExperience: "Fresher",
    jobType: "Part-time",
    description: "Collect and input structured data into spreadsheets."
  },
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
    title: "Digital Marketing Assistant",
    company: "MarketBoost BD",
    location: "Remote",
    requiredSkills: ["SEO", "Content Writing", "Social Media"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Support campaigns and manage basic SEO tasks."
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
    title: "Junior Data Analyst",
    company: "BD Analytics",
    location: "Dhaka",
    requiredSkills: ["Python", "Pandas", "Excel", "Data Visualization"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Process data and create basic dashboards."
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
    title: "Content Writer (Remote)",
    company: "WriteHub",
    location: "Remote",
    requiredSkills: ["Writing", "Research", "SEO"],
    recommendedExperience: "Fresher",
    jobType: "Freelance",
    description: "Write articles and blog posts for company clients."
  },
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
    title: "Junior Accountant",
    company: "FinancePro Ltd",
    location: "Dhaka",
    requiredSkills: ["Excel", "Bookkeeping", "Financial Reporting"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Assist with bookkeeping and monthly reports."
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
    title: "UI/UX Designer Intern",
    company: "DesignCraft",
    location: "Dhaka",
    requiredSkills: ["Figma", "Wireframing", "Prototyping"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Create wireframes and simple prototypes."
  },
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
    title: "Video Editor Intern",
    company: "MediaFlex Digital",
    location: "Chittagong",
    requiredSkills: ["Premiere Pro", "After Effects"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Edit video clips for social channels."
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
    title: "Cybersecurity Analyst Trainee",
    company: "SecureTech BD",
    location: "Dhaka",
    requiredSkills: ["Networking", "Security Basics", "Linux"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Learn and assist in basic security checks."
  },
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
    title: "WordPress Developer",
    company: "SiteBuild Pro",
    location: "Dhaka",
    requiredSkills: ["WordPress", "PHP", "Elementor"],
    recommendedExperience: "Junior",
    jobType: "Full-time",
    description: "Build and maintain WordPress sites."
  },
  {
    title: "AI/ML Research Intern",
    company: "AI Lab Bangladesh",
    location: "Dhaka",
    requiredSkills: ["Python", "NumPy", "TensorFlow", "Machine Learning"],
    recommendedExperience: "Fresher",
    jobType: "Internship",
    description: "Assist with experiments and dataset prep."
  }
];

const resources = [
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
    title: "Node.js Basics",
    platform: "Coursera",
    url: "https://www.coursera.org/learn/nodejs-basics",
    relatedSkills: ["Node.js"],
    cost: "Paid"
  },
  {
    title: "Python for Data Analysis",
    platform: "Coursera",
    url: "https://www.coursera.org/learn/python-data-analysis",
    relatedSkills: ["Python", "Pandas"],
    cost: "Paid"
  },
  {
    title: "Excel from Beginner to Advanced",
    platform: "YouTube",
    url: "https://youtu.be/rwbho0CgEAE",
    relatedSkills: ["MS Excel"],
    cost: "Free"
  },
  {
    title: "Figma UI/UX Tutorial",
    platform: "YouTube",
    url: "https://youtu.be/FTFaQWZBqQ8",
    relatedSkills: ["Figma", "UI/UX"],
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
    title: "Flutter Full Course",
    platform: "YouTube",
    url: "https://youtu.be/VPvVD8t02U8",
    relatedSkills: ["Flutter", "Dart"],
    cost: "Free"
  },
  {
    title: "Firebase Crash Course",
    platform: "YouTube",
    url: "https://youtu.be/9kRgVxULbag",
    relatedSkills: ["Firebase"],
    cost: "Free"
  },
  {
    title: "Basics of Digital Marketing",
    platform: "Google Digital Garage",
    url: "https://learndigital.withgoogle.com/digitalgarage",
    relatedSkills: ["Digital Marketing"],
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
    title: "Canva for Beginners",
    platform: "YouTube",
    url: "https://youtu.be/QbnANdFMIW0",
    relatedSkills: ["Canva"],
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
    title: "Manual Software Testing Full Course",
    platform: "YouTube",
    url: "https://youtu.be/08i-vlX2Y3Q",
    relatedSkills: ["QA Testing"],
    cost: "Free"
  },
  {
    title: "Machine Learning Crash Course",
    platform: "Google",
    url: "https://developers.google.com/machine-learning/crash-course",
    relatedSkills: ["Machine Learning", "TensorFlow"],
    cost: "Free"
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