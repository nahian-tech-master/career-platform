import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";

const Profile = () => {
  usePageTitle("Profile");
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profile, setProfile] = useState({});
  const [skills, setSkills] = useState("");
  const [cv, setCv] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("personal");
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await API.get("/profile/me");
      setProfile(res.data);
      setSkills(res.data.skills.join(", "));
      setCv(res.data.cv || "");
    };
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    try {
      setLoading(true);
      setError("");
      const skillsArray = skills.split(",").map(s => s.trim()).filter(s => s);
      await API.put("/profile/me", { ...profile, skills: skillsArray, cv });
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      const currentSkills = skills ? skills.split(",").map(s => s.trim()) : [];
      if (!currentSkills.includes(newSkill.trim())) {
        setSkills([...currentSkills, newSkill.trim()].join(", "));
        setNewSkill("");
      }
    }
  };

  const removeSkill = (skillToRemove) => {
    const currentSkills = skills.split(",").map(s => s.trim());
    setSkills(currentSkills.filter(s => s !== skillToRemove).join(", "));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">👤 My Profile</h1>
              <p className="text-blue-100">Manage your professional information and career goals</p>
            </div>
            <button
              onClick={() => navigate("/cv-assistant")}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              📄 View CV Assistant
            </button>
          </div>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded-lg">
            ✅ {success}
          </div>
        )}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-lg">
            ❌ {error}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 bg-white rounded-xl shadow-md p-2">
          {["personal", "skills", "career", "cv"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab === "personal" && "👤 Personal"}
              {tab === "skills" && "🎯 Skills"}
              {tab === "career" && "🚀 Career"}
              {tab === "cv" && "📝 CV"}
            </button>
          ))}
        </div>

        {/* Personal Information Tab */}
        {activeTab === "personal" && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  value={profile.fullName || ""}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  value={profile.email || ""}
                  readOnly
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Education</label>
                <input
                  value={profile.education || ""}
                  onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="e.g., Bachelor's in Computer Science"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                <input
                  value={profile.department || ""}
                  onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="e.g., Computer Science"
                />
              </div>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === "skills" && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Technical Skills</h2>
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Add New Skill</label>
              <div className="flex gap-2">
                <input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addSkill()}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="e.g., React, Python, AWS"
                />
                <button
                  onClick={addSkill}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  + Add
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s)
                .map((skill, idx) => (
                  <div
                    key={`${skill}-${idx}`}
                    className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 px-4 py-2 rounded-full flex items-center gap-2 font-semibold"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="text-blue-600 hover:text-red-600 font-bold ml-1"
                    >
                      ✕
                    </button>
                  </div>
                ))}
            </div>
            {!skills.trim() && (
              <p className="text-gray-500 text-center py-8">No skills added yet. Add your first skill above!</p>
            )}
          </div>
        )}

        {/* Career Goals Tab */}
        {activeTab === "career" && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Career Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Experience Level</label>
                <select
                  value={profile.experienceLevel || "Fresher"}
                  onChange={(e) => setProfile({ ...profile, experienceLevel: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                >
                  <option value="Fresher">🌱 Fresher</option>
                  <option value="Junior">👶 Junior (1-2 years)</option>
                  <option value="Mid">👨‍💼 Mid (3-5 years)</option>
                  <option value="Senior">👴 Senior (5+ years)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Track</label>
                <input
                  value={profile.preferredTrack || ""}
                  onChange={(e) => setProfile({ ...profile, preferredTrack: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="e.g., Web Development, Data Science"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Target Role</label>
                <input
                  value={profile.careerGoals?.targetRole || ""}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      careerGoals: { ...profile.careerGoals, targetRole: e.target.value },
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="e.g., Senior Full Stack Developer"
                />
              </div>
            </div>
          </div>
        )}

        {/* CV Tab */}
        {activeTab === "cv" && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">CV & Professional Summary</h2>
            <textarea
              value={cv}
              onChange={(e) => setCv(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition h-48 resize-none"
              placeholder="Paste your CV text or professional summary here..."
            />
            <p className="text-sm text-gray-500 mt-2">💡 Tip: This helps our AI generate better recommendations</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={handleUpdate}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition disabled:opacity-50"
          >
            {loading ? "⏳ Saving..." : "💾 Save Changes"}
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-xl font-bold text-lg hover:bg-gray-300 transition"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;