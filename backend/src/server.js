require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const jobRoutes = require('./routes/jobs');
const resourceRoutes = require('./routes/resources');
const recommendRoutes = require('./routes/recommend');
const skillExtractionRoutes = require('./routes/skillExtraction');
const roadmapRoutes = require('./routes/roadmap');
const careerBotRoutes = require('./routes/careerBot');
const aiAssistantRoutes = require('./routes/aiAssistant');
const skillGapRoutes = require('./routes/skillGaps');
const cvRoutes = require('./routes/cv');

const app = express();

// Connect DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sdg8_career';
connectDB(MONGO_URI);

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/recommend', recommendRoutes);

// Part 2 Routes
app.use('/api/skills', skillExtractionRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/career-bot', careerBotRoutes);
app.use('/api/ai', aiAssistantRoutes);
app.use('/api/skill-gaps', skillGapRoutes);
app.use('/api/cv', cvRoutes);

// Health
app.get('/', (req, res) => res.send('SDG8 Career Backend running'));

// Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));