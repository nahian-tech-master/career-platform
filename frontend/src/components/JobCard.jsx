const JobCard = ({ job, match }) => (
  <div className="border p-4 rounded shadow">
    <div className="flex justify-between items-start mb-2">
      <h3 className="font-bold text-lg">{job?.title || 'No title'}</h3>
      {match?.score && (
        <span className={`px-2 py-1 rounded text-sm font-semibold ${
          match.score >= 70 ? 'bg-green-100 text-green-800' :
          match.score >= 50 ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {match.score}% Match
        </span>
      )}
    </div>
    <p className="text-gray-600 mb-2">{job?.company || 'No company'} - {job?.location || 'No location'}</p>
    <p className="mb-2">Type: {job?.jobType || 'N/A'}, Exp: {job?.recommendedExperience || 'N/A'}</p>
    <p className="mb-2">Skills: {job?.requiredSkills?.join(", ") || 'No skills listed'}</p>
    
    {match?.matchedSkills?.length > 0 && (
      <div className="mt-3">
        <p className="text-sm font-medium text-green-700">
          Matched Skills: {match.matchedSkills.join(", ")}
        </p>
      </div>
    )}
    
    {match?.missingSkills?.length > 0 && (
      <div className="mt-2">
        <p className="text-sm font-medium text-red-700">
          Missing Skills: {match.missingSkills.join(", ")}
        </p>
      </div>
    )}
  </div>
);
export default JobCard;