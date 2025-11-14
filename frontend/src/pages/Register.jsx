import { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    education: "",
    experienceLevel: "Fresher",
    preferredTrack: "",
  });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", formData);
      login(res.data.user, res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Error registering");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className="border p-2 w-full"/>
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-2 w-full"/>
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="border p-2 w-full"/>
        <input name="education" placeholder="Education / Department" value={formData.education} onChange={handleChange} className="border p-2 w-full"/>
        <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="border p-2 w-full">
          <option value="Fresher">Fresher</option>
          <option value="Junior">Junior</option>
          <option value="Mid">Mid</option>
        </select>
        <input name="preferredTrack" placeholder="Preferred Track" value={formData.preferredTrack} onChange={handleChange} className="border p-2 w-full"/>
        <button type="submit" className="bg-blue-600 text-white p-2 w-full">Register</button>
      </form>
    </div>
  );
};

export default Register;