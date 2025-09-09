Screenshot 20250909 012518.png
Screenshot 20250909 012528.png
i have given this command 
"make an web app dashboard of both Student and Mentor using react vite javascript (not typescript and not talwind css) full working with all directory paths i have made login page so keep in mind of this"

and AI has given this :-

eduguard-dashboard/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Sidebar.css
│   │   │   ├── Header.jsx
│   │   │   ├── Header.css
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Layout.jsx
│   │   ├── student/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   ├── RiskProfile.jsx
│   │   │   ├── RiskProfile.css
│   │   │   ├── PerformanceCharts.jsx
│   │   │   ├── PerformanceCharts.css
│   │   │   ├── Announcements.jsx
│   │   │   ├── Announcements.css
│   │   │   ├── AICounseling.jsx
│   │   │   └── AICounseling.css
│   │   └── mentor/
│   │       ├── Dashboard.jsx
│   │       ├── Dashboard.css
│   │       ├── RiskAnalysis.jsx
│   │       ├── RiskAnalysis.css
│   │       ├── Students.jsx
│   │       ├── Students.css
│   │       ├── Reports.jsx
│   │       ├── Reports.css
│   │       ├── ClassData.jsx
│   │       ├── ClassData.css
│   │       ├── Announcements.jsx
│   │       └── Announcements.css
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   └── Login.css
│   ├── utils/
│   │   └── mockData.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
i want mentor all files code and App.jsx,App.css,Main.jsx files code only

I'll provide you with all the mentor component files and the main App files. Here's the complete code:

mentor/Dashboard.jsx
Code 
mentor/Dashboard.css
Code 
mentor/RiskAnalysis.jsx
Code 
mentor/RiskAnalysis.css
Code 
mentor/Students.jsx
Code 


5-hour limit reached ∙ resets 3:30 PM
Upgrade


import React, { useState } from 'react';
import './RiskAnalysis.css';

const RiskAnalysis = () => {
  const [selectedRiskLevel, setSelectedRiskLevel] = useState('all');
  
  const riskStudents = [
    { 
      id: 1, 
      name: 'Alex Johnson', 
      grade: '10A',
      riskLevel: 'high', 
      riskScore: 85,
      factors: ['Attendance', 'Academic Performance', 'Behavioral Issues'],
      lastUpdate: '2 hours ago'
    },
    { 
      id: 2, 
      name: 'Sarah Martinez', 
      grade: '9B',
      riskLevel: 'medium', 
      riskScore: 65,
      factors: ['Academic Performance', 'Social Integration'],
      lastUpdate: '4 hours ago'
    },
    { 
      id: 3, 
      name: 'Mike Wilson', 
      grade: '11A',
      riskLevel: 'high', 
      riskScore: 78,
      factors: ['Attendance', 'Family Issues'],
      lastUpdate: '1 day ago'
    },
    { 
      id: 4, 
      name: 'Emma Davis', 
      grade: '10B',
      riskLevel: 'low', 
      riskScore: 25,
      factors: ['Minor Academic Concerns'],
      lastUpdate: '3 days ago'
    }
  ];

  const riskCategories = {
    high: { color: '#ef4444', label: 'High Risk', count: riskStudents.filter(s => s.riskLevel === 'high').length },
    medium: { color: '#f59e0b', label: 'Medium Risk', count: riskStudents.filter(s => s.riskLevel === 'medium').length },
    low: { color: '#10b981', label: 'Low Risk', count: riskStudents.filter(s => s.riskLevel === 'low').length }
  };

  const filteredStudents = selectedRiskLevel === 'all' 
    ? riskStudents 
    : riskStudents.filter(student => student.riskLevel === selectedRiskLevel);

  const getRiskColor = (level) => {
    return riskCategories[level].color;
  };

  return (
    <div className="risk-analysis">
      <div className="risk-header">
        <h1>Risk Analysis</h1>
        <p>Monitor and analyze student risk factors to provide timely interventions.</p>
      </div>

      <div className="risk-overview">
        {Object.entries(riskCategories).map(([level, data]) => (
          <div 
            key={level} 
            className={`risk-card ${selectedRiskLevel === level ? 'active' : ''}`}
            onClick={() => setSelectedRiskLevel(level)}
          >
            <div className="risk-indicator" style={{ backgroundColor: data.color }}></div>
            <div className="risk-info">
              <h3>{data.label}</h3>
              <span className="risk-count">{data.count} Students</span>
            </div>
          </div>
        ))}
        <div 
          className={`risk-card ${selectedRiskLevel === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedRiskLevel('all')}
        >
          <div className="risk-indicator" style={{ backgroundColor: '#64748b' }}></div>
          <div className="risk-info">
            <h3>All Students</h3>
            <span className="risk-count">{riskStudents.length} Total</span>
          </div>
        </div>
      </div>

      <div className="risk-content">
        <div className="risk-filters">
          <h2>Student Risk Profiles</h2>
          <div className="filter-actions">
            <button className="btn-export">Export Report</button>
            <button className="btn-refresh">Refresh Data</button>
          </div>
        </div>

        <div className="risk-table">
          {filteredStudents.map((student) => (
            <div key={student.id} className="risk-student-card">
              <div className="student-header">
                <div className="student-info">
                  <h3>{student.name}</h3>
                  <span className="grade">Grade {student.grade}</span>
                </div>
                <div className="risk-score">
                  <div 
                    className="score-circle"
                    style={{ borderColor: getRiskColor(student.riskLevel) }}
                  >
                    <span style={{ color: getRiskColor(student.riskLevel) }}>
                      {student.riskScore}%
                    </span>
                  </div>
                  <span className={`risk-badge ${student.riskLevel}`}>
                    {riskCategories[student.riskLevel].label}
                  </span>
                </div>
              </div>

              <div className="risk-factors">
                <h4>Risk Factors:</h4>
                <div className="factors-list">
                  {student.factors.map((factor, index) => (
                    <span key={index} className="factor-tag">
                      {factor}
                    </span>
                  ))}
                </div>
              </div>

              <div className="student-actions">
                <span className="last-update">Last updated: {student.lastUpdate}</span>
                <div className="action-buttons">
                  <button className="btn-view">View Details</button>
                  <button className="btn-intervene">Create Intervention</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;