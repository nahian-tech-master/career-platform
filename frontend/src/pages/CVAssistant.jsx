import React, { useState, useEffect, useContext } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { generateCVPDF, previewCV, printCV, validateCVData } from '../utils/pdfGenerator';
import { generateCVHTML, templateOptions } from '../utils/cvTemplates';

const CVAssistant = () => {
  usePageTitle("CV Assistant");
  const { user } = useContext(AuthContext);
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('preview');
  const [suggestions, setSuggestions] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [htmlPreview, setHtmlPreview] = useState('');
  const [linkedInSuggestions, setLinkedInSuggestions] = useState([]);

  useEffect(() => {
    loadCVData();
    loadTemplates();
  }, []);

  const loadCVData = async () => {
    try {
      setLoading(true);
      const response = await API.get('/cv/preview');
      if (response.data.success) {
        setCvData(response.data.data);
      }
    } catch (error) {
      console.error('Load CV data error:', error);
      setError(error.response?.data?.error || 'Failed to load CV data');
    } finally {
      setLoading(false);
    }
  };

  const loadTemplates = async () => {
    try {
      // Use local template options instead of API call
      setTemplates(templateOptions);
      setSelectedTemplate('modern');
    } catch (error) {
      console.error('Load templates error:', error);
    }
  };

  const generateHTMLPreview = () => {
    try {
      if (!cvData) return;
      
      // Generate HTML preview using frontend templates
      const htmlContent = generateCVHTML(cvData, selectedTemplate);
      setHtmlPreview(htmlContent);
    } catch (error) {
      console.error('HTML preview error:', error);
      setError('Failed to generate preview');
    }
  };

  const downloadPDF = async () => {
    try {
      if (!cvData) {
        setError('No CV data available');
        return;
      }

      // Validate CV data
      const validation = validateCVData(cvData);
      if (!validation.valid) {
        setError(`CV validation failed: ${validation.errors.join(', ')}`);
        return;
      }

      setLoading(true);
      
      // Generate filename
      const filename = `${user?.fullName?.replace(/\s+/g, '_') || 'CV'}_${new Date().toISOString().split('T')[0]}.pdf`;
      
      // Generate PDF using frontend
      const result = await generateCVPDF(cvData, selectedTemplate, filename);
      
      if (!result.success) {
        setError(result.error);
      }

    } catch (error) {
      console.error('Download PDF error:', error);
      setError('Failed to download PDF');
    } finally {
      setLoading(false);
    }
  };

  const loadSuggestions = async () => {
    try {
      setLoading(true);
      const response = await API.post('/cv/suggestions', {
        cvData: cvData,
        targetRole: user?.preferredTrack
      });
      if (response.data.success) {
        setSuggestions(response.data.data.suggestions);
      }
    } catch (error) {
      console.error('Load suggestions error:', error);
      setError('Failed to load suggestions');
    } finally {
      setLoading(false);
    }
  };

  const loadLinkedInSuggestions = async () => {
    try {
      setLoading(true);
      const response = await API.post('/cv/linkedin-suggestions');
      if (response.data.success) {
        setLinkedInSuggestions(response.data.data.suggestions);
      }
    } catch (error) {
      console.error('LinkedIn suggestions error:', error);
      setError('Failed to load LinkedIn suggestions');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'preview' && !htmlPreview) {
      generateHTMLPreview();
    } else if (tab === 'suggestions' && suggestions.length === 0) {
      loadSuggestions();
    } else if (tab === 'linkedin' && linkedInSuggestions.length === 0) {
      loadLinkedInSuggestions();
    }
  };

  if (loading && !cvData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Loading CV Assistant</h3>
          <p className="text-gray-600">Preparing your CV data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">CV Assistant</h1>
              <p className="text-gray-600">
                Create, preview, and download your professional CV with AI-powered suggestions
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={generateHTMLPreview}
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
              >
                {loading ? 'Generating...' : 'Refresh Preview'}
              </button>
              <button
                onClick={() => previewCV(cvData, selectedTemplate)}
                disabled={!cvData}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:bg-gray-400 flex items-center"
              >
                <span className="mr-2">👁️</span>
                Preview
              </button>
              <button
                onClick={() => printCV(cvData, selectedTemplate)}
                disabled={!cvData}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 disabled:bg-gray-400 flex items-center"
              >
                <span className="mr-2">🖨️</span>
                Print
              </button>
              <button
                onClick={downloadPDF}
                disabled={loading || !cvData}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 flex items-center"
              >
                <span className="mr-2">📄</span>
                {loading ? 'Generating...' : 'Download PDF'}
              </button>
            </div>
          </div>
        </div>

        {/* Template Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Choose Template</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h4 className="font-semibold">{template.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                <div className="mt-2">
                  {template.features.map((feature, index) => (
                    <span
                      key={`feature-${template.id}-${index}`}
                      className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mr-1 mt-1"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {[
                { id: 'preview', label: 'CV Preview', icon: '👁️' },
                { id: 'edit', label: 'Edit Data', icon: '✏️' },
                { id: 'suggestions', label: 'Improvements', icon: '💡' },
                { id: 'linkedin', label: 'LinkedIn Tips', icon: '💼' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center px-6 py-4 text-sm font-medium border-b-2 ${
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

          <div className="p-6">
            {activeTab === 'preview' && (
              <CVPreviewTab 
                htmlPreview={htmlPreview} 
                loading={loading}
                onRefresh={generateHTMLPreview}
              />
            )}
            {activeTab === 'edit' && (
              <CVEditTab 
                cvData={cvData} 
                setCvData={setCvData}
                onUpdate={loadCVData}
              />
            )}
            {activeTab === 'suggestions' && (
              <CVSuggestionsTab 
                suggestions={suggestions}
                loading={loading}
                onRefresh={loadSuggestions}
              />
            )}
            {activeTab === 'linkedin' && (
              <LinkedInTab 
                suggestions={linkedInSuggestions}
                loading={loading}
                onRefresh={loadLinkedInSuggestions}
              />
            )}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <span className="text-red-400 mr-3">⚠️</span>
              <div>
                <h3 className="text-red-800 font-medium">Error</h3>
                <p className="text-red-700">{error}</p>
              </div>
              <button
                onClick={() => setError('')}
                className="ml-auto text-red-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// CV Preview Tab Component
const CVPreviewTab = ({ htmlPreview, loading, onRefresh }) => {
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Generating preview...</p>
      </div>
    );
  }

  if (!htmlPreview) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">📄</div>
        <h3 className="text-lg font-semibold mb-2">Preview Not Available</h3>
        <p className="text-gray-600 mb-4">Generate a preview to see how your CV will look</p>
        <button
          onClick={onRefresh}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Generate Preview
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">CV Preview</h3>
        <button
          onClick={onRefresh}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh Preview
        </button>
      </div>
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <iframe
          srcDoc={htmlPreview}
          className="w-full h-96"
          title="CV Preview"
        />
      </div>
      <p className="text-sm text-gray-600 mt-2">
        This is how your CV will appear when printed or saved as PDF
      </p>
    </div>
  );
};

// CV Edit Tab Component
const CVEditTab = ({ cvData, setCvData, onUpdate }) => {
  const [formData, setFormData] = useState(cvData || {});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFormData(cvData || {});
  }, [cvData]);

  const handleSave = async () => {
    try {
      setSaving(true);
      await API.put('/cv/update-profile', formData);
      await onUpdate();
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Save error:', error);
      alert('Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const addSkill = () => {
    const newSkill = prompt('Enter a new skill:');
    if (newSkill) {
      setFormData(prev => ({
        ...prev,
        skills: [...(prev.skills || []), newSkill]
      }));
    }
  };

  const removeSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  if (!formData.personalInfo) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Edit CV Data</h3>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Personal Information */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold mb-3">Personal Information</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={formData.personalInfo.fullName || ''}
              onChange={(e) => updateFormData('fullName', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="text"
              value={formData.personalInfo.phone || ''}
              onChange={(e) => updateFormData('phone', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              value={formData.personalInfo.location || ''}
              onChange={(e) => updateFormData('location', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
            <input
              type="text"
              value={formData.personalInfo.linkedIn || ''}
              onChange={(e) => updateFormData('linkedIn', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold mb-3">Professional Summary</h4>
        <textarea
          value={formData.professionalSummary || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, professionalSummary: e.target.value }))}
          rows="4"
          className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Write a compelling professional summary..."
        />
      </div>

      {/* Skills */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-semibold">Skills</h4>
          <button
            onClick={addSkill}
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
          >
            Add Skill
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {(formData.skills || []).map((skill, index) => (
            <span
              key={`skill-edit-${skill}-${index}`}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center"
            >
              {skill}
              <button
                onClick={() => removeSkill(index)}
                className="ml-2 text-blue-600 hover:text-blue-800"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// CV Suggestions Tab Component
const CVSuggestionsTab = ({ suggestions, loading, onRefresh }) => {
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Analyzing your CV...</p>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">💡</div>
        <h3 className="text-lg font-semibold mb-2">Get CV Improvement Suggestions</h3>
        <p className="text-gray-600 mb-4">Let our AI analyze your CV and provide personalized suggestions</p>
        <button
          onClick={onRefresh}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Analyze CV
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">CV Improvement Suggestions</h3>
        <button
          onClick={onRefresh}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh Analysis
        </button>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div
            key={`suggestion-${index}`}
            className={`p-4 rounded-lg border-l-4 ${
              suggestion.priority === 'high' ? 'border-red-500 bg-red-50' :
              suggestion.priority === 'medium' ? 'border-yellow-500 bg-yellow-50' :
              'border-blue-500 bg-blue-50'
            }`}
          >
            <div className="flex items-start">
              <div className={`text-2xl mr-3 ${
                suggestion.priority === 'high' ? 'text-red-600' :
                suggestion.priority === 'medium' ? 'text-yellow-600' :
                'text-blue-600'
              }`}>
                {suggestion.type === 'missing' ? '⚠️' :
                 suggestion.type === 'improvement' ? '📈' : '🤖'}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">{suggestion.category}</h4>
                <p className="text-gray-700 mt-1">{suggestion.suggestion}</p>
                <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                  suggestion.priority === 'high' ? 'bg-red-100 text-red-800' :
                  suggestion.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {suggestion.priority} priority
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// LinkedIn Tab Component
const LinkedInTab = ({ suggestions, loading, onRefresh }) => {
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Analyzing your LinkedIn profile...</p>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">💼</div>
        <h3 className="text-lg font-semibold mb-2">LinkedIn Profile Optimization</h3>
        <p className="text-gray-600 mb-4">Get personalized suggestions to improve your LinkedIn profile</p>
        <button
          onClick={onRefresh}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Analyze Profile
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">LinkedIn Profile Suggestions</h3>
        <button
          onClick={onRefresh}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh Analysis
        </button>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div
            key={`linkedin-${index}`}
            className="bg-white border border-gray-200 rounded-lg p-4"
          >
            <div className="flex items-start">
              <div className="text-2xl mr-3 text-blue-600">💼</div>
              <div className="flex-1">
                <h4 className="font-semibold text-blue-800">{suggestion.section}</h4>
                <p className="text-gray-600 text-sm mt-1">Current: {suggestion.current}</p>
                <p className="text-gray-700 mt-2">{suggestion.suggestion}</p>
                {suggestion.example && (
                  <div className="mt-3 p-3 bg-blue-50 rounded border-l-4 border-blue-300">
                    <p className="text-sm text-blue-800 font-medium">Example:</p>
                    <p className="text-sm text-blue-700 mt-1">{suggestion.example}</p>
                  </div>
                )}
                <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${
                  suggestion.priority === 'high' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {suggestion.priority} priority
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CVAssistant;
