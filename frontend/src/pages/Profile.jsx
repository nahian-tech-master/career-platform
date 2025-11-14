import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState({});
  const [skills, setSkills] = useState("");
  const [cv, setCv] = useState("");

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
    await API.put("/profile/me", { ...profile, skills: skills.split(",").map(s => s.trim()), cv });
    alert("Profile updated!");
  };

  return (
    <div className="max-w-lg mx-auto mt-6 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Profile</h2>
      <input value={profile.fullName || ""} onChange={e => setProfile({...profile, fullName: e.target.value})} className="border p-2 w-full mb-2" />
      <input value={profile.email || ""} readOnly className="border p-2 w-full mb-2 bg-gray-100" />
      <input value={profile.education || ""} onChange={e => setProfile({...profile, education: e.target.value})} className="border p-2 w-full mb-2"/>
      <select value={profile.experienceLevel || "Fresher"} onChange={e => setProfile({...profile, experienceLevel: e.target.value})} className="border p-2 w-full mb-2">
        <option value="Fresher">Fresher</option>
        <option value="Junior">Junior</option>
        <option value="Mid">Mid</option>
      </select>
      <input value={profile.preferredTrack || ""} onChange={e => setProfile({...profile, preferredTrack: e.target.value})} className="border p-2 w-full mb-2"/>
      <input value={skills} onChange={e => setSkills(e.target.value)} placeholder="Skills (comma separated)" className="border p-2 w-full mb-2"/>
      <textarea value={cv} onChange={e => setCv(e.target.value)} placeholder="CV text" className="border p-2 w-full mb-2 h-24"/>
      <button onClick={handleUpdate} className="bg-blue-600 text-white p-2 w-full">Update Profile</button>
    </div>
  );
};

export default Profile;