import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  // Hide navbar on home page for non-logged-in users
  if (!user && location.pathname === "/") {
    return null;
  }

  return (
    <nav className="p-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white flex sticky top-0 right-0 justify-between z-50 shadow-lg">
      <Link to="/" className="font-bold text-xl hover:text-blue-400 transition">
        🚀 Career Platform
      </Link>
      <div className="space-x-4 flex items-center">
        {user ? (
          <>
            <Link to="/dashboard" className="hover:text-blue-400 transition">Dashboard</Link>
            <Link to="/jobs" className="hover:text-blue-400 transition">Jobs</Link>
            <Link to="/resources" className="hover:text-blue-400 transition">Resources</Link>
            <Link to="/skills" className="hover:text-blue-400 transition">Skills</Link>
            <Link to="/roadmap" className="hover:text-blue-400 transition">Roadmap</Link>
            <Link to="/career-bot" className="hover:text-blue-400 transition">CareerBot</Link>
            <Link to="/cv-assistant" className="hover:text-blue-400 transition">CV Assistant</Link>
            <Link to="/profile" className="hover:text-blue-400 transition">Profile</Link>
            <button 
              onClick={logout} 
              className="ml-4 bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/login" 
              className="px-4 py-2 rounded-lg hover:bg-gray-700 transition"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;