import React, { useState, useEffect } from 'react';
import API from '../api/api';

const SkillGapAnalysis = ({ job, onClose }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('gaps');

  useEffect(() => {
    if (job) {
      analyzeSkillGaps();
    }
  }, [job]);

  const analyzeSkillGaps = async () => {
    try {
      setLoading(true);
      const response = await API.post('/skill-gaps/analyze-job', {
        jobId: job._id
      });

      if (response.data.success) {
        setAnalysis(response.data.data);
      }
    } catch (error) {
      console.error('Skill gap analysis error:', error);
      setError(error.response?.data?.error || 'Failed to analyze skill gaps');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Analyzing Skill Gaps</h3>
            <p className="text-gray-600">Comparing your skills with job requirements...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="text-red-500 text-4xl mb-4">⚠️</div>
            <h3 className="text-lg font-semibold mb-2 text-red-800">Analysis Failed</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <div className="flex space-x-3">
              <button
                onClick={analyzeSkillGaps}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Try Again
              </button>
              <button
                onClick={onClose}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">Skill Gap Analysis</h2>
              <p className="text-blue-100">
                {analysis.jobInfo.title} at {analysis.jobInfo.company}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl"
            >
              ✕
            </button>
          </div>
          
          {/* Match Score */}
          <div className="mt-4 flex items-center">
            <div className="text-3xl font-bold mr-4">
              {analysis.skillAnalysis.matchPercentage}%
            </div>
            <div>
              <div className="text-sm opacity-90">Skill Match</div>
              <div className={`font-semibold ${
                analysis.skillAnalysis.matchPercentage >= 80 ? 'text-green-200' :
                analysis.skillAnalysis.matchPercentage >= 60 ? 'text-yellow-200' :
                'text-red-200'
              }`}>
                {analysis.skillAnalysis.skillStrength}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex">
            {[
              { id: 'gaps', label: 'Skill Gaps', icon: '📊' },
              { id: 'resources', label: 'Learning Resources', icon: '📚' },
              { id: 'plan', label: 'Action Plan', icon: '🎯' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center pp-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'gaps' && (
            <SkillGapsTab analysis={analysis} />
          )}
          {activeTab === 'resources' && (
            <LearningResourcesTab analysis={analysis} />
          )}
          {activeTab === 'plan' && (
            <ActionPlanTab analysis={analysis} />
          )}
        </div>
      </div>
    </div>
  );
};

// Skill Gaps Tab Component
const SkillGapsTab = ({ analysis }) => {
  return (
    <div className="space-y-6">
      {/* Skills Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-800">
            {analysis.skillAnalysis.matchedSkills.length}
          </div>
          <div className="text-sm text-green-600">Skills You Have</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-red-800">
            {analysis.skillAnalysis.missingSkills.length}
          </div>
          <div className="text-sm text-red-600">Skills to Learn</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-800">
            {analysis.skillAnalysis.totalSkillsRequired}
          </div>
          <div className="text-sm text-blue-600">Total Required</div>
        </div>
      </div>

      {/* Matched Skills */}
      {analysis.skillAnalysis.matchedSkills.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center">
            <span className="mr-2">✅</span>
            Skills You Already Have
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.skillAnalysis.matchedSkills.map((skill, index) => (
              <span
                key={`matched-${skill}-${index}`}
                className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Missing Skills */}
      {analysis.skillAnalysis.missingSkills.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-red-800 mb-3 flex items-center">
            <span className="mr-2">❌</span>
            Skills You Need to Learn
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.skillAnalysis.missingSkills.map((skill, index) => (
              <span
                key={`missing-${skill}-${index}`}
                className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Learning Time Estimate */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-800 mb-2">📅 Estimated Learning Time</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="font-bold text-blue-900">
              {analysis.recommendations.estimatedTimeToClose.totalHours}h
            </div>
            <div className="text-blue-600">Total Hours</div>
          </div>
          <div>
            <div className="font-bold text-blue-900">
              {analysis.recommendations.estimatedTimeToClose.weeksAt10HoursPerWeek} weeks
            </div>
            <div className="text-blue-600">At 10h/week</div>
          </div>
          <div>
            <div className="font-bold text-blue-900">
              {analysis.recommendations.estimatedTimeToClose.weeksAt20HoursPerWeek} weeks
            </div>
            <div className="text-blue-600">At 20h/week</div>
          </div>
          <div>
            <div className="font-bold text-blue-900">
              {analysis.recommendations.estimatedTimeToClose.recommendation}
            </div>
            <div className="text-blue-600">Recommended</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Learning Resources Tab Component
const LearningResourcesTab = ({ analysis }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">📚 Recommended Learning Resources</h3>
        <p className="text-gray-600">
          Curated resources to help you learn the skills you need
        </p>
      </div>

      {analysis.recommendations.resources.map((skillRec, index) => (
        <div key={`skill-rec-${skillRec.skill}-${index}`} className="border border-gray-200 rounded-lg p-4">
          <h4 className="font-semibold text-lg mb-3 flex items-center">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm mr-3">
              {skillRec.skill}
            </span>
            Learning Resources
          </h4>
          
          {/* Database Resources */}
          {skillRec.resources.length > 0 && (
            <div className="mb-4">
              <h5 className="font-medium text-gray-700 mb-2">💎 Premium Resources</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {skillRec.resources.map((resource, idx) => (
                  <a
                    key={`resource-${resource.id}-${idx}`}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 border border-gray-200 rounded hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <div className="font-medium text-blue-800">{resource.title}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {resource.platform} • {resource.cost}
                    </div>
                    {resource.relatedSkills && resource.relatedSkills.length > 0 && (
                      <div className="text-xs text-gray-500 mt-2">
                        Also covers: {resource.relatedSkills.slice(0, 3).join(', ')}
                      </div>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}
          
          {/* Fallback Resources */}
          {skillRec.fallbackResources.length > 0 && (
            <div>
              <h5 className="font-medium text-gray-700 mb-2">🌐 Free Resources</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {skillRec.fallbackResources.map((resource, idx) => (
                  <a
                    key={`fallback-${idx}`}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-gray-50 border border-gray-200 rounded hover:bg-gray-100 transition-colors"
                  >
                    <div className="font-medium text-gray-800">{resource.title}</div>
                    <div className="text-sm text-gray-600 mt-1">
                      {resource.platform} • {resource.cost}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

// Action Plan Tab Component
const ActionPlanTab = ({ analysis }) => {
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">🎯 Your Action Plan</h3>
        <p className="text-gray-600">
          Step-by-step plan to improve your job match
        </p>
      </div>

      {/* Next Steps */}
      <div>
        <h4 className="font-semibold text-lg mb-4">📋 Recommended Actions</h4>
        <div className="space-y-3">
          {analysis.nextSteps.map((step, index) => (
            <div
              key={`step-${index}`}
              className={`p-4 rounded-lg border-l-4 ${
                step.priority === 'high' ? 'border-red-500 bg-red-50' :
                step.priority === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                'border-blue-500 bg-blue-50'
              }`}
            >
              <div className="flex items-start">
                <div className={`text-2xl mr-4 ${
                  step.priority === 'high' ? 'text-red-600' :
                  step.priority === 'medium' ? 'text-yellow-600' :
                  'text-blue-600'
                }`}>
                  {step.action === 'apply' ? '🚀' :
                   step.action === 'learn' ? '📖' :
                   step.action === 'strengthen' ? '💪' :
                   '💾'}
                </div>
                <div className="flex-1">
                  <h5 className="font-semibold mb-1">{step.title}</h5>
                  <p className="text-gray-700 text-sm">{step.description}</p>
                  <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                    step.priority === 'high' ? 'bg-red-100 text-red-800' :
                    step.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {step.priority} priority
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Plan */}
      {analysis.recommendations.learningPlan.length > 0 && (
        <div>
          <h4 className="font-semibold text-lg mb-4">📈 Learning Priority Order</h4>
          <div className="space-y-3">
            {analysis.recommendations.learningPlan.map((skillPlan, index) => (
              <div
                key={`plan-${skillPlan.skill}-${index}`}
                className="flex items-center p-3 bg-gray-50 rounded-lg"
              >
                <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-4">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{skillPlan.skill}</div>
                  <div className="text-sm text-gray-600">
                    {skillPlan.category} • ~{skillPlan.estimatedHours}h to learn
                  </div>
                </div>
                <div className={`px-2 py-1 text-xs rounded-full ${
                  skillPlan.priority === 1 ? 'bg-red-100 text-red-800' :
                  skillPlan.priority === 2 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  Priority {skillPlan.priority}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillGapAnalysis;
