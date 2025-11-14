import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import JobCard from "../components/JobCard";
import ResourceCard from "../components/ResourceCard";
import ErrorBoundary from "../components/ErrorBoundary";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      const jobsRes = await API.get("/recommend/jobs");
      const resRes = await API.get("/recommend/resources");
      
      // Filter jobs to only show high matching percentage (70% or higher)
      const highMatchJobs = jobsRes.data.filter(jobItem => jobItem.match?.score >= 70);
      
      setJobs(highMatchJobs);
      setResources(resRes.data);
    };
    fetchRecommendations();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Welcome, {user?.fullName}</h1>
      <h2 className="text-lg font-semibold mt-4">Recommended Jobs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {jobs.map((jobItem, index) => (
          <ErrorBoundary key={jobItem?.job?._id || `job-${index}`}>
            <JobCard job={jobItem?.job} match={jobItem?.match} />
          </ErrorBoundary>
        ))}
      </div>
      <h2 className="text-lg font-semibold mt-6">Recommended Resources</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((r, index) => (
          <ErrorBoundary key={r?._id ?? `resource-${index}`}>
            <ResourceCard resource={r} />
          </ErrorBoundary>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;