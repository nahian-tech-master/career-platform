import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Resources from "./pages/Resources";
import Profile from "./pages/Profile";
import Skills from "./pages/Skills";
import Roadmap from "./pages/Roadmap";
import CareerBot from "./pages/CareerBot";
import CVAssistant from "./pages/CVAssistant";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/career-bot" element={<CareerBot />} />
          <Route path="/cv-assistant" element={<CVAssistant />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;