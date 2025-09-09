import React, { useState } from 'react';
import { Send, Bot, User, Paperclip, Mic, MoreVertical } from 'lucide-react';
import './AICounseling.css';

const AICounseling = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      message: 'Hello Alex! I\'m your AI counselor. How can I help you today?',
      time: '10:00 AM'
    },
    {
      id: 2,
      type: 'user',
      message: 'I\'m struggling with my math assignments lately.',
      time: '10:02 AM'
    },
    {
      id: 3,
      type: 'bot',
      message: 'I understand math can be challenging. Based on your recent performance, I see you\'re having difficulty with algebra. Would you like me to suggest some resources or study strategies?',
      time: '10:03 AM'
    },
    {
      id: 4,
      type: 'user',
      message: 'Yes, that would be helpful. I especially struggle with quadratic equations.',
      time: '10:05 AM'
    },
    {
      id: 5,
      type: 'bot',
      message: 'Here are some strategies for mastering quadratic equations:\n\n1. Start with the basics - review factoring\n2. Practice the quadratic formula regularly\n3. Use visual aids and graphing\n4. Try our interactive math module\n\nI can also schedule a tutoring session with Mr. Johnson if you\'d like.',
      time: '10:06 AM'
    }
  ]);

  const quickActions = [
    'Study Tips',
    'Schedule Tutoring',
    'Career Guidance',
    'Stress Management',
    'Exam Preparation'
  ];

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: 'user',
        message: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([...messages, newMessage]);
      setMessage('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          type: 'bot',
          message: 'I understand your concern. Let me analyze your situation and provide personalized guidance...',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  return (
    <div className="ai-counseling">
      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-info">
            <div className="bot-avatar">
              <Bot size={24} />
            </div>
            <div>
              <h2>AI Counselor</h2>
              <span className="status">Online • Ready to help</span>
            </div>
          </div>
          <button className="options-btn">
            <MoreVertical size={20} />
          </button>
        </div>

        <div className="messages-container">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.type}`}>
              <div className="message-avatar">
                {msg.type === 'bot' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-content">
                <p>{msg.message}</p>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="quick-actions">
          {quickActions.map((action, index) => (
            <button 
              key={index} 
              className="quick-action-btn"
              onClick={() => setMessage(action)}
            >
              {action}
            </button>
          ))}
        </div>

        <div className="chat-input">
          <button className="attach-btn">
            <Paperclip size={20} />
          </button>
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="voice-btn">
            <Mic size={20} />
          </button>
          <button className="send-btn" onClick={handleSend}>
            <Send size={20} />
          </button>
        </div>
      </div>

      <div className="counseling-sidebar">
        <div className="sidebar-section">
          <h3>Recent Topics</h3>
          <ul className="topics-list">
            <li>Math Difficulties</li>
            <li>Study Schedule</li>
            <li>Exam Anxiety</li>
            <li>Career Options</li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h3>Resources</h3>
          <div className="resources-list">
            <a href="#" className="resource-link">Study Techniques Guide</a>
            <a href="#" className="resource-link">Time Management Tips</a>
            <a href="#" className="resource-link">Mental Health Support</a>
            <a href="#" className="resource-link">Academic Calendar</a>
          </div>
        </div>

        <div className="sidebar-section">
          <h3>Counseling Stats</h3>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">15</span>
              <span className="stat-label">Sessions This Month</span>
            </div>
            <div className="stat">
              <span className="stat-value">87%</span>
              <span className="stat-label">Issues Resolved</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICounseling;