import React, { useState, useEffect, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';

const Roadmap = () => {
  usePageTitle("Roadmap");
  const { user } = useContext(AuthContext);
  const [roadmaps, setRoadmaps] = useState([]);
  const [activeRoadmap, setActiveRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showGenerateForm, setShowGenerateForm] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    targetRole: 'Frontend Developer',
    timeframe: '6 months',
    learningHoursPerWeek: 10
  });

  const roleOptions = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'Mobile Developer',
    'DevOps Engineer',
    'UI/UX Designer',
    'Software Engineer'
  ];

  // Load user's existing roadmaps
  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      setLoading(true);
      const response = await API.get('/roadmap');
      if (response.data.success) {
        setRoadmaps(response.data.data);
        if (response.data.data.length > 0 && !activeRoadmap) {
          setActiveRoadmap(response.data.data[0]);
        }
      }
    } catch (error) {
      console.error('Fetch roadmaps error:', error);
      setError('Failed to load roadmaps');
    } finally {
      setLoading(false);
    }
  };

  // Generate new roadmap
  const handleGenerateRoadmap = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await API.post('/roadmap/generate', formData);
      if (response.data.success) {
        const newRoadmap = response.data.data;
        setRoadmaps([newRoadmap, ...roadmaps]);
        setActiveRoadmap(newRoadmap);
        setShowGenerateForm(false);
      }
    } catch (error) {
      console.error('Generate roadmap error:', error);
      setError(error.response?.data?.error || 'Failed to generate roadmap');
    } finally {
      setLoading(false);
    }
  };

  // Update phase progress
  const handlePhaseToggle = async (phaseIndex, isCompleted) => {
    if (!activeRoadmap) return;

    try {
      const response = await API.put(`/roadmap/${activeRoadmap._id}/progress`, {
        phaseIndex,
        isCompleted
      });

      if (response.data.success) {
        const updatedRoadmap = response.data.data;
        setActiveRoadmap(updatedRoadmap);
        
        // Update in roadmaps list
        setRoadmaps(roadmaps.map(r => 
          r._id === updatedRoadmap._id ? updatedRoadmap : r
        ));
      }
    } catch (error) {
      console.error('Update progress error:', error);
      setError('Failed to update progress');
    }
  };

  // Delete roadmap
  const handleDeleteRoadmap = async (roadmapId) => {
    if (!confirm('Are you sure you want to delete this roadmap?')) return;

    try {
      await API.delete(`/roadmap/${roadmapId}`);
      const updatedRoadmaps = roadmaps.filter(r => r._id !== roadmapId);
      setRoadmaps(updatedRoadmaps);
      
      if (activeRoadmap && activeRoadmap._id === roadmapId) {
        setActiveRoadmap(updatedRoadmaps.length > 0 ? updatedRoadmaps[0] : null);
      }
    } catch (error) {
      console.error('Delete roadmap error:', error);
      setError('Failed to delete roadmap');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Career Roadmaps</h1>
              <p className="text-gray-600">
                AI-generated personalized learning paths to achieve your career goals
              </p>
            </div>
            <button
              onClick={() => setShowGenerateForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <span className="mr-2">+</span>
              Generate New Roadmap
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Roadmap List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">My Roadmaps</h3>
              
              {loading && roadmaps.length === 0 ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                </div>
              ) : roadmaps.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">🎯</div>
                  <p>No roadmaps yet</p>
                  <p className="text-sm">Generate your first roadmap!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {roadmaps.map((roadmap) => (
                    <div
                      key={roadmap._id}
                      onClick={() => setActiveRoadmap(roadmap)}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        activeRoadmap && activeRoadmap._id === roadmap._id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-sm">{roadmap.targetRole}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {roadmap.timeframe} • {roadmap.generatedBy}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="text-xs text-gray-600">
                          {roadmap.progress.completedPhases}/{roadmap.progress.totalPhases} phases
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteRoadmap(roadmap._id);
                          }}
                          className="text-red-500 hover:text-red-700 text-xs"
                        >
                          Delete
                        </button>
                      </div>
                      {/* Progress Bar */}
                      <div className="mt-2 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all"
                          style={{
                            width: `${(roadmap.progress.completedPhases / roadmap.progress.totalPhases) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Main Content - Roadmap Details */}
          <div className="lg:col-span-3">
            {activeRoadmap ? (
              <RoadmapDetails 
                roadmap={activeRoadmap} 
                onPhaseToggle={handlePhaseToggle}
                loading={loading}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold mb-2">Ready to Start Your Journey?</h3>
                <p className="text-gray-600 mb-6">
                  Generate a personalized career roadmap tailored to your goals and current skills.
                </p>
                <button
                  onClick={() => setShowGenerateForm(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                >
                  Generate My First Roadmap
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="fixed bottom-4 right-4 bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg">
            <div className="flex items-center">
              <span className="text-red-400 mr-2">⚠️</span>
              <span className="text-red-700">{error}</span>
              <button
                onClick={() => setError('')}
                className="ml-4 text-red-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Generate Roadmap Modal */}
        {showGenerateForm && (
          <GenerateRoadmapModal
            formData={formData}
            setFormData={setFormData}
            roleOptions={roleOptions}
            onSubmit={handleGenerateRoadmap}
            onClose={() => setShowGenerateForm(false)}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
};

// Generate Roadmap Modal Component
const GenerateRoadmapModal = ({ formData, setFormData, roleOptions, onSubmit, onClose, loading }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Generate New Roadmap</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target Role
            </label>
            <select
              value={formData.targetRole}
              onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Timeframe
            </label>
            <select
              value={formData.timeframe}
              onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="3 months">3 Months</option>
              <option value="6 months">6 Months</option>
              <option value="9 months">9 Months</option>
              <option value="12 months">12 Months</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Learning Hours per Week: {formData.learningHoursPerWeek}
            </label>
            <input
              type="range"
              min="5"
              max="40"
              step="5"
              value={formData.learningHoursPerWeek}
              onChange={(e) => setFormData({ ...formData, learningHoursPerWeek: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>5h</span>
              <span>20h</span>
              <span>40h</span>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                'Generate Roadmap'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Roadmap Details Component
const RoadmapDetails = ({ roadmap, onPhaseToggle, loading }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{roadmap.targetRole}</h2>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mt-2">
              <span>📅 {roadmap.timeframe}</span>
              <span>⏰ {roadmap.learningHoursPerWeek}h/week</span>
              <span>🤖 {roadmap.generatedBy}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">
              {Math.round((roadmap.progress.completedPhases / roadmap.progress.totalPhases) * 100)}%
            </div>
            <div className="text-sm text-gray-600">Complete</div>
          </div>
        </div>
        
        {/* Progress Overview */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress: {roadmap.progress.completedPhases} of {roadmap.progress.totalPhases} phases</span>
            <span>Created: {formatDate(roadmap.createdAt)}</span>
          </div>
          <div className="bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-300"
              style={{
                width: `${(roadmap.progress.completedPhases / roadmap.progress.totalPhases) * 100}%`
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Skills Overview */}
      <div className="p-6 border-b border-gray-200 bg-gray-50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Current Skills</h3>
            <div className="flex flex-wrap gap-2">
              {roadmap.currentSkills.map((skill, index) => (
                <span
                  key={`current-skill-${skill}-${index}`}
                  className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Target Skills</h3>
            <div className="flex flex-wrap gap-2 max-h-20 overflow-y-auto">
              {roadmap.targetSkills.slice(0, 8).map((skill, index) => (
                <span
                  key={`target-skill-${skill}-${index}`}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
              {roadmap.targetSkills.length > 8 && (
                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                  +{roadmap.targetSkills.length - 8} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Phases */}
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">Learning Phases</h3>
        <div className="space-y-6">
          {roadmap.phases.map((phase, index) => (
            <PhaseCard
              key={index}
              phase={phase}
              index={index}
              isCompleted={phase.isCompleted}
              onToggle={(isCompleted) => onPhaseToggle(index, isCompleted)}
              loading={loading}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Phase Card Component
const PhaseCard = ({ phase, index, isCompleted, onToggle, loading }) => {
  return (
    <div className={`border-2 rounded-lg p-4 transition-all ${
      isCompleted 
        ? 'border-green-500 bg-green-50' 
        : 'border-gray-200 hover:border-gray-300'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
            isCompleted 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-200 text-gray-600'
          }`}>
            {isCompleted ? '✓' : index + 1}
          </div>
          <div>
            <h4 className="font-semibold text-gray-800">{phase.title}</h4>
            <p className="text-sm text-gray-600">{phase.phase}</p>
          </div>
        </div>
        <button
          onClick={() => onToggle(!isCompleted)}
          disabled={loading}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            isCompleted
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isCompleted ? 'Completed' : 'Mark Complete'}
        </button>
      </div>

      <p className="text-gray-700 mb-4">{phase.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Topics */}
        <div>
          <h5 className="font-medium text-gray-800 mb-2">Topics to Learn</h5>
          <div className="space-y-1">
            {phase.topics.map((topic, idx) => (
              <div key={`topic-${topic}-${idx}`} className="text-sm text-gray-600 flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                {topic}
              </div>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div>
          <h5 className="font-medium text-gray-800 mb-2">Projects</h5>
          <div className="space-y-2">
            {phase.projects.map((project, idx) => (
              <div key={`project-${project.title}-${idx}`} className="p-2 bg-white rounded border">
                <div className="font-medium text-sm text-gray-800">{project.title}</div>
                <div className="text-xs text-gray-600 mt-1">{project.description}</div>
                <span className={`inline-block mt-1 px-2 py-1 text-xs rounded-full ${
                  project.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                  project.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {project.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div>
          <h5 className="font-medium text-gray-800 mb-2">Resources</h5>
          <div className="space-y-2">
            {phase.resources.map((resource, idx) => (
              <a
                key={`resource-${resource.title}-${idx}`}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-2 bg-blue-50 rounded border border-blue-200 hover:bg-blue-100 transition-colors"
              >
                <div className="font-medium text-sm text-blue-800">{resource.title}</div>
                <div className="text-xs text-blue-600">{resource.type}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between text-sm text-gray-600">
        <span>Estimated Time: {phase.estimatedHours} hours</span>
        <span>Phase {index + 1} of {phase.totalPhases || 'N/A'}</span>
      </div>
    </div>
  );
};

export default Roadmap;
