import { useEffect, useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import JobCard from "../components/JobCard";
import ResourceCard from "../components/ResourceCard";
import ErrorBoundary from "../components/ErrorBoundary";

const Dashboard = () => {
  usePageTitle("Dashboard");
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
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Header Section */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Welcome, {user?.fullName}! 👋</h1>
              <p className="text-blue-100 text-lg">Here are your personalized career recommendations</p>
            </div>
            <div className="hidden md:block text-6xl opacity-20">🚀</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        {/* Recommended Jobs Section */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 text-white rounded-lg mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4m0 0L14 6m2-2l2 2M9 20h6m-6 0a9 9 0 01-9-9m9 9a9 9 0 019-9" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Recommended Jobs</h2>
              <p className="text-gray-600 text-sm mt-1">Positions matching your profile (70%+ match)</p>
            </div>
          </div>

          {jobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((jobItem, index) => (
                <ErrorBoundary key={jobItem?.job?._id || `job-${index}`}>
                  <div className="transform transition hover:scale-105">
                    <JobCard job={jobItem?.job} match={jobItem?.match} />
                  </div>
                </ErrorBoundary>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-12 text-center border-2 border-dashed border-gray-200">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Job Recommendations Yet</h3>
              <p className="text-gray-600">Complete your profile and add your skills to get personalized job recommendations.</p>
            </div>
          )}
        </div>

        {/* Recommended Resources Section */}
        <div>
          <div className="flex items-center mb-8">
            <div className="flex items-center justify-center w-10 h-10 bg-green-600 text-white rounded-lg mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25c0 5.105 3.07 9.772 7.5 11.906m0-13c5.5 0 10 4.745 10 10.25 0 5.105-3.07 9.772-7.5 11.906M12 6.253L9.612 9.662m0 0C7.837 12.026 7 14.934 7 18.25m0 0h14m-5 0c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Learning Resources</h2>
              <p className="text-gray-600 text-sm mt-1">Curated content to boost your skills</p>
            </div>
          </div>

          {resources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((r, index) => (
                <ErrorBoundary key={r?._id ?? `resource-${index}`}>
                  <div className="transform transition hover:scale-105">
                    <ResourceCard resource={r} />
                  </div>
                </ErrorBoundary>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-12 text-center border-2 border-dashed border-gray-200">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Resources Available</h3>
              <p className="text-gray-600">Check back soon for curated learning resources tailored to your career path.</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
          <div className="bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl p-8 md:p-12 border border-blue-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="font-semibold text-gray-900 mb-2">Build Your Profile</h3>
                <p className="text-gray-600 text-sm">Complete your profile to get better recommendations</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">🛣️</div>
                <h3 className="font-semibold text-gray-900 mb-2">Career Roadmap</h3>
                <p className="text-gray-600 text-sm">Get a personalized roadmap for your career growth</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">💬</div>
                <h3 className="font-semibold text-gray-900 mb-2">Career Bot</h3>
                <p className="text-gray-600 text-sm">Chat with our AI for career guidance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;