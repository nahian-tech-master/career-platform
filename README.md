# Career Platform

A full-stack career development platform built with React, Express, and MongoDB. This application helps users explore career paths, extract skills from documents, generate personalized roadmaps, and receive AI-powered career guidance.

## Features

- **User Authentication**: Secure login and registration with JWT
- **Profile Management**: Build and manage professional profiles
- **Job Recommendations**: Personalized job suggestions based on skills
- **Skill Extraction**: Extract skills from resumes and documents
- **Career Roadmaps**: AI-generated career development roadmaps
- **Career Bot**: Interactive AI assistant for career guidance
- **Skill Gap Analysis**: Identify and track skill gaps
- **Resource Library**: Curated learning resources
- **CV Management**: Upload and manage CVs

## Tech Stack

**Frontend:**
- React 19
- Vite
- React Router
- Tailwind CSS
- Axios

**Backend:**
- Node.js with Express
- MongoDB with Mongoose
- JWT Authentication
- Google Generative AI
- Multer for file uploads

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/career-platform.git
cd career-platform
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/sdg8_career

# Server Port
PORT=5000

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Google Generative AI
GOOGLE_API_KEY=your_google_api_key_here

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

**Note:** You'll need to:
- Ensure MongoDB is running locally or provide a MongoDB Atlas connection string
- Get a Google API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

Start the backend server:

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

In a new terminal, navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Seed Database (Optional)

To populate the database with sample data:

```bash
cd backend
npm run seed
```

## Project Structure

```
career-platform/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Custom middleware
│   │   ├── seed/            # Database seeding
│   │   └── server.js        # Express app entry point
│   ├── package.json
│   └── .env                 # Environment variables (create this)
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API calls
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Available Scripts

### Backend

- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Profile
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

### Jobs
- `GET /api/jobs` - Get job listings
- `GET /api/jobs/:id` - Get job details

### Skills
- `POST /api/skills/extract` - Extract skills from document
- `GET /api/skills` - Get user skills

### Roadmap
- `POST /api/roadmap/generate` - Generate career roadmap
- `GET /api/roadmap` - Get user roadmap

### Career Bot
- `POST /api/career-bot/chat` - Chat with AI assistant

### More endpoints available in the backend routes

## Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/sdg8_career` |
| `PORT` | Server port | `5000` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secret_key` |
| `GOOGLE_API_KEY` | Google Generative AI API key | `your_api_key` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check your `MONGO_URI` in `.env`
- For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/dbname`

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Run `npm run dev -- --port 3000`

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that backend CORS middleware is properly configured

### API Key Issues
- Verify `GOOGLE_API_KEY` is valid and has proper permissions
- Check API quota limits in Google Cloud Console

## Development Workflow

1. **Start MongoDB** (if running locally)
2. **Start Backend**: `cd backend && npm run dev`
3. **Start Frontend**: `cd frontend && npm run dev` (in another terminal)
4. **Access Application**: Open `http://localhost:5173` in your browser

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## License

ISC

## Support

For issues or questions, please open an issue on the GitHub repository.

---

**Last Updated:** November 2025
