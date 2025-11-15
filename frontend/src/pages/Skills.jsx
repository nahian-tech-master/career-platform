import React, { useState, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';

const Skills = () => {
  usePageTitle("Skills");
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [profileText, setProfileText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'cv'

  // Extract skills from profile text
  const handleProfileExtraction = async () => {
    if (!profileText.trim()) {
      setError('Please enter your profile text');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await API.post('/skills/extract-profile', {
        profileText: profileText
      });

      if (response.data.success) {
        setExtractedData(response.data.data);
        setError('');
      }
    } catch (error) {
      console.error('Profile extraction error:', error);
      setError(error.response?.data?.error || 'Failed to extract skills from profile');
    } finally {
      setLoading(false);
    }
  };

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      
      // Check file type
      if (file.type !== 'application/pdf' && file.type !== 'text/plain') {
        setError('Only PDF and text files are supported');
        return;
      }
      
      setSelectedFile(file);
      setError('');
    }
  };

  // Extract skills from CV file
  const handleCVExtraction = async () => {
    if (!selectedFile) {
      setError('Please select a CV file');
      return;
    }

    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('cv', selectedFile);

    try {
      const response = await API.post('/skills/extract-cv', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        setExtractedData(response.data.data);
        setError('');
      }
    } catch (error) {
      console.error('CV extraction error:', error);
      setError(error.response?.data?.error || 'Failed to extract skills from CV');
    } finally {
      setLoading(false);
    }
  };

  // Verify selected skills
  const handleSkillVerification = async (verifiedSkills, rejectedSkills) => {
    setLoading(true);
    
    try {
      const response = await API.post('/skills/verify', {
        verifiedSkills,
        rejectedSkills
      });

      if (response.data.success) {
        alert(`Successfully verified ${response.data.data.verifiedSkills.length} skills!`);
        // Optionally refresh extracted data or redirect
      }
    } catch (error) {
      console.error('Skill verification error:', error);
      setError(error.response?.data?.error || 'Failed to verify skills');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Skills Extraction</h1>
          <p className="text-gray-600">
            Extract and analyze your skills from your CV or profile description using AI-powered technology.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('profile')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'profile'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Profile Text
              </button>
              <button
                onClick={() => setActiveTab('cv')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${
                  activeTab === 'cv'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                CV Upload
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Profile Text Tab */}
            {activeTab === 'profile' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Extract Skills from Profile Description</h3>
                <textarea
                  value={profileText}
                  onChange={(e) => setProfileText(e.target.value)}
                  placeholder="Enter your professional profile, experience, and skills here..."
                  className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <div className="mt-4">
                  <button
                    onClick={handleProfileExtraction}
                    disabled={loading || !profileText.trim()}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Extracting...
                      </>
                    ) : (
                      'Extract Skills'
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* CV Upload Tab */}
            {activeTab === 'cv' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Extract Skills from CV</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.txt"
                    className="hidden"
                    id="cv-upload"
                  />
                  <label
                    htmlFor="cv-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <div className="text-4xl text-gray-400 mb-2">📄</div>
                    <p className="text-gray-600 mb-2">
                      Click to upload your CV (PDF or TXT)
                    </p>
                    <p className="text-sm text-gray-400">Maximum file size: 5MB</p>
                  </label>
                  
                  {selectedFile && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <p className="text-blue-800 font-medium">{selectedFile.name}</p>
                      <p className="text-blue-600 text-sm">
                        Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="mt-4">
                  <button
                    onClick={handleCVExtraction}
                    disabled={loading || !selectedFile}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Extracting...
                      </>
                    ) : (
                      'Extract Skills from CV'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex">
              <div className="text-red-400 mr-3">⚠️</div>
              <div>
                <h3 className="text-red-800 font-medium">Error</h3>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Results Display */}
        {extractedData && (
          <SkillsResults 
            data={extractedData} 
            onVerifySkills={handleSkillVerification}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
};

// Skills Results Component
const SkillsResults = ({ data, onVerifySkills, loading }) => {
  const [selectedSkills, setSelectedSkills] = useState(
    new Set(data.extractedSkills.map(skill => skill.skill))
  );

  const toggleSkill = (skillName) => {
    const newSelected = new Set(selectedSkills);
    if (newSelected.has(skillName)) {
      newSelected.delete(skillName);
    } else {
      newSelected.add(skillName);
    }
    setSelectedSkills(newSelected);
  };

  const handleVerify = () => {
    const verifiedSkills = Array.from(selectedSkills);
    const rejectedSkills = data.extractedSkills
      .filter(skill => !selectedSkills.has(skill.skill))
      .map(skill => skill.skill);
    
    onVerifySkills(verifiedSkills, rejectedSkills);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Extraction Results</h2>
      
      {/* Metadata */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-600">Method:</span>
            <p className="text-gray-800">{data.metadata.method}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Processing Time:</span>
            <p className="text-gray-800">{data.metadata.processingTime}ms</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Text Length:</span>
            <p className="text-gray-800">{data.metadata.textLength} characters</p>
          </div>
        </div>
      </div>

      {/* Extracted Skills */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Extracted Skills ({data.extractedSkills.length})
        </h3>
        <p className="text-gray-600 mb-4">
          Click on skills to select/deselect them for verification:
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {data.extractedSkills.map((skill, index) => (
            <div
              key={`skill-${skill.skill}-${index}`}
              onClick={() => toggleSkill(skill.skill)}
              className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                selectedSkills.has(skill.skill)
                  ? 'border-blue-500 bg-blue-50 text-blue-800'
                  : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-gray-400'
              }`}
            >
              <div className="font-medium">{skill.skill}</div>
              <div className="text-xs mt-1">
                <span className="text-gray-500">
                  {skill.category} • {Math.round(skill.confidence * 100)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Extracted Roles */}
      {data.extractedRoles && data.extractedRoles.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Suggested Roles ({data.extractedRoles.length})
          </h3>
          <div className="space-y-3">
            {data.extractedRoles.map((role, index) => (
              <div key={`role-${role.role}-${index}`} className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="font-medium text-green-800">{role.role}</div>
                <div className="text-sm text-green-600 mt-1">
                  Confidence: {Math.round(role.confidence * 100)}%
                </div>
                {role.keywords && role.keywords.length > 0 && (
                  <div className="text-xs text-green-600 mt-2">
                    Keywords: {role.keywords.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Verification Button */}
      <div className="border-t pt-4">
        <button
          onClick={handleVerify}
          disabled={loading || selectedSkills.size === 0}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Verifying...
            </>
          ) : (
            `Verify ${selectedSkills.size} Selected Skills`
          )}
        </button>
        <p className="text-sm text-gray-600 mt-2">
          Selected skills will be added to your profile
        </p>
      </div>
    </div>
  );
};

export default Skills;
