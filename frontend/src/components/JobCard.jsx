import React, { useState } from 'react';
import SkillGapAnalysis from './SkillGapAnalysis';

const JobCard = ({ job, match }) => {
  const [showSkillGapAnalysis, setShowSkillGapAnalysis] = useState(false);

  return (
    <>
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

        {/* Action Buttons */}
        <div className="mt-4 flex space-x-2">
          <button
            onClick={() => setShowSkillGapAnalysis(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors flex items-center"
          >
            <span className="mr-1">📊</span>
            Analyze Skill Gap
          </button>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-200 transition-colors">
            View Details
          </button>
        </div>
      </div>

      {/* Skill Gap Analysis Modal */}
      {showSkillGapAnalysis && (
        <SkillGapAnalysis
          job={job}
          onClose={() => setShowSkillGapAnalysis(false)}
        />
      )}
    </>
  );
};
export default JobCard;