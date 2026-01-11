import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('chat');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  return (
    <div className="dashboard-container" data-testid="dashboard">
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo" data-testid="sidebar-logo">AI Legal Assistant</div>
          <div className="sidebar-subtitle">Indian Law Expert</div>
        </div>

        <div className="sidebar-nav">
          <div
            className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
            data-testid="nav-chat"
          >
            <span>💬</span>
            <span>Legal Chat</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'document' ? 'active' : ''}`}
            onClick={() => setActiveTab('document')}
            data-testid="nav-document"
          >
            <span>📄</span>
            <span>Document Analysis</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'case' ? 'active' : ''}`}
            onClick={() => setActiveTab('case')}
            data-testid="nav-case"
          >
            <span>⚖️</span>
            <span>Case Strength</span>
          </div>
          <div
            className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
            data-testid="nav-history"
          >
            <span>📚</span>
            <span>Chat History</span>
          </div>
        </div>

        <div className="sidebar-footer">
          {user && (
            <div className="user-info" data-testid="user-info">
              <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
              <div className="user-details">
                <div className="user-name">{user.name}</div>
                <div className="user-email">{user.email}</div>
              </div>
            </div>
          )}
          <button className="btn btn-logout" onClick={onLogout} data-testid="logout-button">
            Logout
          </button>
        </div>
      </div>

      <div className="main-content">
        {activeTab === 'chat' && <ChatTab />}
        {activeTab === 'document' && <DocumentTab />}
        {activeTab === 'case' && <CaseStrengthTab />}
        {activeTab === 'history' && <HistoryTab />}
      </div>
    </div>
  );
}

function ChatTab() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API}/ask-legal-question`,
        { question: input },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const assistantMessage = {
        role: 'assistant',
        content: response.data.answer,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      const errorMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error processing your question. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <div className="content-header">
        <h2 className="content-title" data-testid="chat-title">Legal Chat</h2>
        <p className="content-subtitle">Ask questions about Indian law in English, Hindi, or Marathi</p>
      </div>
      <div className="content-body">
        <div className="chat-container" data-testid="chat-container">
          <div className="chat-messages" data-testid="chat-messages">
            {messages.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">💬</div>
                <p className="empty-text">Start a conversation by asking a legal question</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                className={`message ${msg.role}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                data-testid={`message-${msg.role}`}
              >
                <div className="message-avatar">
                  {msg.role === 'user' ? 'U' : 'AI'}
                </div>
                <div className="message-content">
                  <div className="message-header">
                    <span className="message-sender">
                      {msg.role === 'user' ? 'You' : 'Legal Assistant'}
                    </span>
                    <span className="message-time">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="message-text">{msg.content}</div>
                </div>
              </motion.div>
            ))}
            {loading && (
              <div className="message assistant" data-testid="typing-indicator">
                <div className="message-avatar">AI</div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-input-container">
            <div className="chat-input-wrapper">
              <textarea
                className="chat-input"
                placeholder="Ask about IPC, CrPC, CPC, or any Indian law..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                rows={1}
                data-testid="chat-input"
              />
              <button
                className="btn btn-send"
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                data-testid="send-button"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function DocumentTab() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      handleUpload(selectedFile);
    }
  };

  const handleUpload = async (uploadFile) => {
    setLoading(true);
    setAnalysis('');

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('file', uploadFile);

      const response = await axios.post(
        `${API}/analyze-document`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setAnalysis(response.data.analysis);
    } catch (err) {
      setAnalysis('Error analyzing document: ' + (err.response?.data?.detail || 'Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="content-header">
        <h2 className="content-title" data-testid="document-title">Document Analysis</h2>
        <p className="content-subtitle">Upload legal documents for AI-powered analysis</p>
      </div>
      <div className="content-body">
        <div className="upload-section">
          <div
            className="upload-area"
            onClick={() => fileInputRef.current.click()}
            data-testid="upload-area"
          >
            <div className="upload-icon">📄</div>
            <p className="upload-text">Click to upload a document</p>
            <p className="upload-hint">Supports PDF, DOCX, and TXT files</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            className="file-input"
            accept=".pdf,.docx,.txt"
            onChange={handleFileSelect}
            data-testid="file-input"
          />

          {loading && (
            <div className="loading" data-testid="loading">
              <div className="spinner"></div>
            </div>
          )}

          {analysis && (
            <motion.div
              className="analysis-result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-testid="analysis-result"
            >
              <h3 className="analysis-title">Analysis Result</h3>
              <div className="analysis-content">{analysis}</div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}

function CaseStrengthTab() {
  const [caseDescription, setCaseDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!caseDescription.trim() || loading) return;

    setLoading(true);
    setResult(null);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API}/case-strength`,
        { case_description: caseDescription },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResult(response.data);
    } catch (err) {
      setResult({
        score: 0,
        reasoning: 'Error analyzing case: ' + (err.response?.data?.detail || 'Please try again.')
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="content-header">
        <h2 className="content-title" data-testid="case-title">Case Strength Analysis</h2>
        <p className="content-subtitle">Get an AI evaluation of your case strength under Indian law</p>
      </div>
      <div className="content-body">
        <div className="case-form">
          <div className="form-group">
            <label className="form-label" htmlFor="case-desc">Case Description</label>
            <textarea
              id="case-desc"
              className="form-textarea"
              placeholder="Describe your case in detail..."
              value={caseDescription}
              onChange={(e) => setCaseDescription(e.target.value)}
              data-testid="case-description"
            />
          </div>
          <button
            className="btn btn-primary"
            onClick={handleAnalyze}
            disabled={loading || !caseDescription.trim()}
            data-testid="analyze-button"
          >
            {loading ? 'Analyzing...' : 'Analyze Case Strength'}
          </button>

          {result && (
            <motion.div
              className="strength-result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              data-testid="strength-result"
            >
              <div className="strength-score">
                <div className="score-circle" data-testid="score-value">{result.score}</div>
                <p className="score-label">Case Strength Score (0-100)</p>
              </div>
              <div className="strength-reasoning" data-testid="reasoning">{result.reasoning}</div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}

function HistoryTab() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API}/chat-history`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(response.data);
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="content-header">
        <h2 className="content-title" data-testid="history-title">Chat History</h2>
        <p className="content-subtitle">View your previous legal consultations</p>
      </div>
      <div className="content-body">
        {loading ? (
          <div className="loading" data-testid="loading">
            <div className="spinner"></div>
          </div>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <p className="empty-text">No chat history yet</p>
          </div>
        ) : (
          <div className="chat-messages" data-testid="history-list">
            {history.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                data-testid="history-item"
              >
                <div className="message user">
                  <div className="message-avatar">U</div>
                  <div className="message-content">
                    <div className="message-text">{item.question}</div>
                  </div>
                </div>
                <div className="message assistant">
                  <div className="message-avatar">AI</div>
                  <div className="message-content">
                    <div className="message-text">{item.answer}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;
