import { useEffect, useState } from "react";
import API from "../api/api";
import { usePageTitle } from "../hooks/usePageTitle";
import JobCard from "../components/JobCard";
import ErrorBoundary from "../components/ErrorBoundary";

const Jobs = () => {
  usePageTitle("Jobs");
  const [allJobs, setAllJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Job filters
  const [jobFilters, setJobFilters] = useState({
    location: '',
    jobType: '',
    title: '',
    company: '',
    experience: ''
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const jobsRes = await API.get("/jobs");
        const jobs = jobsRes.data.map(job => ({
          job: job,
          match: null
        }));
        setAllJobs(jobs);
        setFilteredJobs(jobs);
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Filter jobs when filters change
  useEffect(() => {
    let filtered = allJobs;

    // Apply all content-based filters first (these take priority)
    if (jobFilters.location) {
      filtered = filtered.filter(jobItem => 
        jobItem.job?.location?.toLowerCase().includes(jobFilters.location.toLowerCase())
      );
    }

    if (jobFilters.jobType) {
      filtered = filtered.filter(jobItem => 
        jobItem.job?.jobType?.toLowerCase() === jobFilters.jobType.toLowerCase()
      );
    }

    if (jobFilters.title) {
      filtered = filtered.filter(jobItem => 
        jobItem.job?.title?.toLowerCase().includes(jobFilters.title.toLowerCase())
      );
    }

    if (jobFilters.company) {
      filtered = filtered.filter(jobItem => 
        jobItem.job?.company?.toLowerCase().includes(jobFilters.company.toLowerCase())
      );
    }

    if (jobFilters.experience) {
      filtered = filtered.filter(jobItem => 
        jobItem.job?.recommendedExperience?.toLowerCase() === jobFilters.experience.toLowerCase()
      );
    }

    setFilteredJobs(filtered);
  }, [jobFilters, allJobs]);

  const handleFilterChange = (filterType, value) => {
    setJobFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setJobFilters({ location: '', jobType: '', title: '', company: '', experience: '' });
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Opportunities</h1>
        <p className="text-gray-600">Find your next career opportunity from {allJobs.length} available positions</p>
      </div>

      {/* Filter Section */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Filter Jobs</h2>
          <button
            onClick={clearFilters}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Clear All Filters
          </button>
        </div>

        {/* Filter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
            <input
              type="text"
              placeholder="Search by title..."
              value={jobFilters.title}
              onChange={(e) => handleFilterChange('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
            <input
              type="text"
              placeholder="Search by company..."
              value={jobFilters.company}
              onChange={(e) => handleFilterChange('company', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              placeholder="Search by location..."
              value={jobFilters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
            <select
              value={jobFilters.jobType}
              onChange={(e) => handleFilterChange('jobType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="internship">Internship</option>
              <option value="freelance">Freelance</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
            <select
              value={jobFilters.experience}
              onChange={(e) => handleFilterChange('experience', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Levels</option>
              <option value="fresher">Fresher</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid-level</option>
              <option value="senior">Senior</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            {filteredJobs.length} Job{filteredJobs.length !== 1 ? 's' : ''} Found
          </h3>

          {/* Results info */}
          <div className="text-sm text-gray-600">
            <span>Showing all available jobs</span>
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((jobItem, index) => (
            <ErrorBoundary key={jobItem?.job?._id || `job-${index}`}>
              <JobCard job={jobItem?.job} match={jobItem?.match} />
            </ErrorBoundary>
          ))
        ) : (
          <div className="col-span-full">
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <div className="mb-4">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria or clearing filters to see more results.</p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Jobs;