const ResourceCard = ({ resource }) => {
  const isFree = resource?.cost?.toLowerCase() === 'free';
  const platformColor = {
    'youtube': 'bg-red-100 text-red-800',
    'coursera': 'bg-blue-100 text-blue-800',
    'udemy': 'bg-purple-100 text-purple-800',
    'edx': 'bg-green-100 text-green-800',
    'pluralsight': 'bg-orange-100 text-orange-800',
    'linkedin learning': 'bg-blue-100 text-blue-800',
    'khan academy': 'bg-teal-100 text-teal-800',
    'freecodecamp': 'bg-green-100 text-green-800',
  };
  
  const getPlatformColor = (platform) => {
    const normalizedPlatform = platform?.toLowerCase() || '';
    return platformColor[normalizedPlatform] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
          {resource?.title || 'No title available'}
        </h3>
        
        {/* Platform and Cost badges */}
        <div className="flex items-center justify-between mb-3">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPlatformColor(resource?.platform)}`}>
            {resource?.platform || 'Unknown Platform'}
          </span>
          
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${
            isFree ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {isFree ? '🆓 Free' : '💰 Paid'}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        {/* Skills */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Related Skills:</p>
          <div className="flex flex-wrap gap-2">
            {resource?.relatedSkills?.length > 0 ? (
              resource.relatedSkills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                >
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-gray-500 text-sm italic">No skills listed</span>
            )}
          </div>
        </div>
        
        {/* Action button */}
        <div className="mt-4">
          {resource?.url && resource.url !== '#' ? (
            <a 
              href={resource.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              <span>View Resource</span>
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ) : (
            <div className="text-center py-2 text-gray-500 text-sm">
              No URL available
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default ResourceCard;