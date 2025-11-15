import { useEffect, useState } from "react";
import API from "../api/api";
import { usePageTitle } from "../hooks/usePageTitle";
import ResourceCard from "../components/ResourceCard";
import ErrorBoundary from "../components/ErrorBoundary";

const Resources = () => {
  usePageTitle("Resources");
  const [allResources, setAllResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRecommended, setShowRecommended] = useState(false);

  // Resource filters
  const [resourceFilters, setResourceFilters] = useState({
    platform: '',
    cost: '',
    skill: '',
    title: ''
  });

  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        // Fetch both regular resources and recommended resources
        const [regularResourcesRes, recommendedResourcesRes] = await Promise.all([
          API.get("/resources"),
          API.get("/recommend/resources")
        ]);

        // Process regular resources
        const regularResources = regularResourcesRes.data.map(resource => ({
          ...resource,
          isRecommended: false
        }));

        // Process recommended resources 
        const recommendedResources = recommendedResourcesRes.data.map(resource => ({
          ...resource,
          isRecommended: true
        }));

        // Combine all resources
        const combinedResources = [...recommendedResources, ...regularResources];

        setAllResources(combinedResources);
        setFilteredResources(combinedResources);
      } catch (error) {
        console.error('Error fetching resources:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, []);

  // Filter resources when filters change
  useEffect(() => {
    let filtered = allResources;

    // Filter by recommendation status
    if (showRecommended) {
      filtered = filtered.filter(resource => resource.isRecommended);
    }

    if (resourceFilters.platform) {
      filtered = filtered.filter(resource => 
        resource?.platform?.toLowerCase().includes(resourceFilters.platform.toLowerCase())
      );
    }

    if (resourceFilters.cost) {
      filtered = filtered.filter(resource => 
        resource?.cost?.toLowerCase() === resourceFilters.cost.toLowerCase()
      );
    }

    if (resourceFilters.title) {
      filtered = filtered.filter(resource => 
        resource?.title?.toLowerCase().includes(resourceFilters.title.toLowerCase())
      );
    }

    if (resourceFilters.skill) {
      filtered = filtered.filter(resource => 
        resource?.relatedSkills?.some(skill => 
          skill.toLowerCase().includes(resourceFilters.skill.toLowerCase())
        )
      );
    }

    setFilteredResources(filtered);
  }, [resourceFilters, allResources, showRecommended]);

  const handleResourceFilterChange = (filterType, value) => {
    setResourceFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearResourceFilters = () => {
    setResourceFilters({ platform: '', cost: '', skill: '', title: '' });
    setShowRecommended(false);
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Resources</h1>
        <p className="text-gray-600">Discover {allResources.length} curated learning resources to advance your skills</p>
      </div>

      {/* Filter Section */}
      <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Filter Resources</h2>
          <button
            onClick={clearResourceFilters}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Clear All Filters
          </button>
        </div>

        {/* Recommendation Toggle */}
        <div className="mb-6">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showRecommended}
              onChange={(e) => setShowRecommended(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Show only recommended resources
            </span>
          </label>
        </div>

        {/* Filter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Resource Title</label>
            <input
              type="text"
              placeholder="Search by title..."
              value={resourceFilters.title}
              onChange={(e) => handleResourceFilterChange('title', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
            <input
              type="text"
              placeholder="e.g., YouTube, Coursera..."
              value={resourceFilters.platform}
              onChange={(e) => handleResourceFilterChange('platform', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cost</label>
            <select
              value={resourceFilters.cost}
              onChange={(e) => handleResourceFilterChange('cost', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Costs</option>
              <option value="free">Free</option>
              <option value="paid">Paid</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skill</label>
            <input
              type="text"
              placeholder="Search by skill..."
              value={resourceFilters.skill}
              onChange={(e) => handleResourceFilterChange('skill', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            {filteredResources.length} Resource{filteredResources.length !== 1 ? 's' : ''} Found
          </h3>

          {/* Results info */}
          <div className="text-sm text-gray-600">
            {showRecommended ? (
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full font-medium">
                Showing recommended resources only
              </span>
            ) : (
              <span>Showing all available resources</span>
            )}
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredResources.length > 0 ? (
          filteredResources.map((resource, index) => (
            <ErrorBoundary key={resource?._id || `resource-${index}`}>
              <div className="relative">
                {resource.isRecommended && (
                  <div className="absolute -top-2 -right-2 z-10">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      ⭐ Recommended
                    </span>
                  </div>
                )}
                <ResourceCard resource={resource} />
              </div>
            </ErrorBoundary>
          ))
        ) : (
          <div className="col-span-full">
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <div className="mb-4">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search criteria or clearing filters to see more results.</p>
              <button
                onClick={clearResourceFilters}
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
export default Resources;