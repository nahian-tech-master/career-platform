import React, { useState, useEffect, useContext, useRef } from 'react';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';
import { usePageTitle } from '../hooks/usePageTitle';

const CareerBot = () => {
  usePageTitle("CareerBot");
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [helpTopics, setHelpTopics] = useState([]);
  const [error, setError] = useState('');
  const [showSessionList, setShowSessionList] = useState(false);
  const messagesEndRef = useRef(null);

  // Load data on component mount
  useEffect(() => {
    loadHelpTopics();
    loadChatSessions();
  }, []);

  // Auto scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Load help topics
  const loadHelpTopics = async () => {
    try {
      const response = await API.get('/career-bot/help-topics');
      if (response.data.success) {
        setHelpTopics(response.data.data);
      }
    } catch (error) {
      console.error('Load help topics error:', error);
    }
  };

  // Load chat sessions
  const loadChatSessions = async () => {
    try {
      const response = await API.get('/career-bot/sessions');
      if (response.data.success) {
        setSessions(response.data.data);
      }
    } catch (error) {
      console.error('Load sessions error:', error);
    }
  };

  // Load specific chat session
  const loadChatSession = async (sessionId) => {
    try {
      const response = await API.get(`/career-bot/sessions/${sessionId}`);
      if (response.data.success) {
        const session = response.data.data;
        setActiveSession(session);
        setMessages(session.messages || []);
        setShowSessionList(false);
      }
    } catch (error) {
      console.error('Load chat session error:', error);
      setError('Failed to load chat session');
    }
  };

  // Create new chat session
  const createNewSession = async () => {
    try {
      const response = await API.post('/career-bot/sessions', {
        title: 'Career Chat'
      });
      if (response.data.success) {
        const newSession = response.data.data;
        setActiveSession({ sessionId: newSession.sessionId, messages: [] });
        setMessages([]);
        loadChatSessions(); // Refresh sessions list
        setShowSessionList(false);
      }
    } catch (error) {
      console.error('Create session error:', error);
      setError('Failed to create new chat session');
    }
  };

  // Send message to CareerBot
  const sendMessage = async (messageText = inputMessage) => {
    if (!messageText.trim()) return;

    const userMessage = {
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);
    setError('');

    try {
      const response = await API.post('/career-bot/message', {
        message: messageText,
        sessionId: activeSession?.sessionId
      });

      if (response.data.success) {
        const botMessage = {
          role: 'assistant',
          content: response.data.data.response,
          timestamp: response.data.data.timestamp
        };

        setMessages(prev => [...prev, botMessage]);
        
        // Update active session
        if (!activeSession) {
          setActiveSession({ sessionId: response.data.data.sessionId, messages: [] });
        }
        
        // Refresh sessions list
        loadChatSessions();
      }
    } catch (error) {
      console.error('Send message error:', error);
      setError(error.response?.data?.error || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  // Handle quick topic selection
  const handleTopicClick = (topic) => {
    if (topic.sampleQuestions && topic.sampleQuestions.length > 0) {
      sendMessage(topic.sampleQuestions[0]);
    }
  };

  // Handle input keypress
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`${showSessionList ? 'w-80' : 'w-16'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}>
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {showSessionList && (
              <h2 className="font-semibold text-gray-800">Chat Sessions</h2>
            )}
            <button
              onClick={() => setShowSessionList(!showSessionList)}
              className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
            >
              {showSessionList ? '◀' : '▶'}
            </button>
          </div>
        </div>

        {/* Session List */}
        {showSessionList && (
          <div className="flex-1 overflow-y-auto p-4">
            <button
              onClick={createNewSession}
              className="w-full mb-4 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center"
            >
              <span className="mr-2">+</span>
              New Chat
            </button>
            
            <div className="space-y-2">
              {sessions.map((session) => (
                <div
                  key={session.sessionId}
                  onClick={() => loadChatSession(session.sessionId)}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    activeSession?.sessionId === session.sessionId
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-medium text-sm text-gray-800">
                    {session.title || 'Career Chat'}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    {session.messageCount} messages
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {new Date(session.lastActivity).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                🤖
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">CareerBot</h1>
                <p className="text-sm text-gray-600">Your AI Career Assistant</p>
              </div>
            </div>
            
            {/* Status indicator */}
            <div className="flex items-center text-sm text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Online
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <WelcomeScreen 
              helpTopics={helpTopics} 
              onTopicClick={handleTopicClick}
              userName={user?.fullName}
            />
          ) : (
            <div className="max-w-4xl mx-auto space-y-4">
              {messages.map((message, index) => (
                <MessageBubble
                  key={`message-${message.role}-${message.timestamp}-${index}`}
                  message={message}
                  isBot={message.role === 'assistant'}
                />
              ))}
              {loading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-4xl mx-auto">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
                <button
                  onClick={() => setError('')}
                  className="text-red-500 hover:text-red-700 text-xs mt-1"
                >
                  Dismiss
                </button>
              </div>
            )}
            
            <div className="flex items-end space-x-4">
              <div className="flex-1">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about career guidance, skills, interview prep, or job search..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows="2"
                  disabled={loading}
                />
              </div>
              <button
                onClick={() => sendMessage()}
                disabled={loading || !inputMessage.trim()}
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <span className="text-xl">➤</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Welcome Screen Component
const WelcomeScreen = ({ helpTopics, onTopicClick, userName }) => {
  return (
    <div className="max-w-4xl mx-auto text-center py-8">
      <div className="text-6xl mb-4">🤖</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Welcome to CareerBot{userName ? `, ${userName.split(' ')[0]}` : ''}!
      </h2>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        I'm here to help you navigate your tech career journey. Ask me about career paths, 
        skill development, interview preparation, or anything related to your professional growth.
      </p>

      {/* Help Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {helpTopics.map((topic) => (
          <div
            key={topic.id}
            onClick={() => onTopicClick(topic)}
            className="p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md cursor-pointer transition-all"
          >
            <h3 className="font-semibold text-gray-800 mb-2">{topic.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{topic.description}</p>
            {topic.sampleQuestions && topic.sampleQuestions.length > 0 && (
              <div className="text-xs text-blue-600">
                "Click to ask: {topic.sampleQuestions[0]}"
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Start Messages */}
      <div className="text-left max-w-2xl mx-auto">
        <h3 className="font-semibold text-gray-800 mb-3">Quick Start Questions:</h3>
        <div className="space-y-2">
          {[
            "What career path suits my skills?",
            "How can I improve my programming skills?",
            "What should I include in my resume?",
            "How do I prepare for technical interviews?"
          ].map((question, index) => (
            <button
              key={`quick-question-${index}`}
              onClick={() => onTopicClick({ sampleQuestions: [question] })}
              className="block w-full text-left p-3 bg-blue-50 rounded-lg hover:bg-blue-100 text-blue-800 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Message Bubble Component
const MessageBubble = ({ message, isBot }) => {
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex max-w-3xl ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          isBot ? 'bg-blue-600 mr-3' : 'bg-gray-600 ml-3'
        }`}>
          <span className="text-white text-sm">
            {isBot ? '🤖' : '👤'}
          </span>
        </div>
        
        {/* Message Content */}
        <div className={`rounded-lg px-4 py-3 ${
          isBot 
            ? 'bg-white border border-gray-200' 
            : 'bg-blue-600 text-white'
        }`}>
          <div className="whitespace-pre-wrap">{message.content}</div>
          <div className={`text-xs mt-2 ${
            isBot ? 'text-gray-500' : 'text-blue-100'
          }`}>
            {formatTime(message.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

// Typing Indicator Component
const TypingIndicator = () => {
  return (
    <div className="flex justify-start mb-4">
      <div className="flex max-w-3xl">
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3">
          <span className="text-white text-sm">🤖</span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-3">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper function to format time
const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export default CareerBot;
