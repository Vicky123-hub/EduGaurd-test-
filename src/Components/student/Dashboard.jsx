import React from 'react';
import { TrendingUp, TrendingDown, Users, BookOpen, Clock, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockStudentData } from '../../utils/mockData';
import './Dashboard.css';

const Dashboard = () => {
  const { riskLevel, riskScore, attendance, grades, performanceData, subjects } = mockStudentData;

  const getRiskColor = (level) => {
    switch(level.toLowerCase()) {
      case 'low': return '#4ade80';
      case 'medium': return '#fbbf24';
      case 'high': return '#ef4444';
      default: return '#888';
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Track your academic progress and performance</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: getRiskColor(riskLevel) }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <h3>Risk Level</h3>
            <p className="stat-value" style={{ color: getRiskColor(riskLevel) }}>
              {riskLevel}
            </p>
            <span className="stat-badge">{riskScore}%</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon attendance">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <h3>Attendance</h3>
            <p className="stat-value">{attendance}%</p>
            <span className="stat-change positive">+2% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon grades">
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <h3>Current Grade</h3>
            <p className="stat-value">{grades.current}%</p>
            <span className="stat-change negative">
              {grades.trend === 'down' ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
              {Math.abs(grades.current - grades.previous)}%
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon activities">
            <Award size={24} />
          </div>
          <div className="stat-content">
            <h3>Activities</h3>
            <p className="stat-value">8</p>
            <span className="stat-badge">3 pending</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="chart-container">
          <div className="chart-header">
            <h2>Performance Trend</h2>
            <select className="chart-filter">
              <option>Last 6 Months</option>
              <option>Last Year</option>
              <option>All Time</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e" />
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a3e' }}
                labelStyle={{ color: '#fff' }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#667eea" 
                strokeWidth={2}
                dot={{ fill: '#667eea', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="subjects-container">
          <h2>Subject Performance</h2>
          <div className="subjects-list">
            {subjects.map((subject, index) => (
              <div key={index} className="subject-item">
                <div className="subject-info">
                  <h4>{subject.name}</h4>
                  <span className={`risk-badge ${subject.risk.toLowerCase()}`}>
                    {subject.risk} Risk
                  </span>
                </div>
                <div className="subject-score">
                  <span className="score-value">{subject.score}%</span>
                  <div className="score-bar">
                    <div 
                      className="score-fill"
                      style={{ 
                        width: `${subject.score}%`,
                        background: getRiskColor(subject.risk)
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="recent-activities">
        <h2>Recent Activities</h2>
        <div className="activities-list">
          <div className="activity-item">
            <Clock size={16} />
            <span>Math homework submitted</span>
            <time>2 hours ago</time>
          </div>
          <div className="activity-item">
            <Clock size={16} />
            <span>Science quiz completed</span>
            <time>5 hours ago</time>
          </div>
          <div className="activity-item">
            <Clock size={16} />
            <span>English assignment reviewed</span>
            <time>1 day ago</time>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;