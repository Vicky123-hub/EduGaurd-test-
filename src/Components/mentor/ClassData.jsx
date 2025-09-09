import React, { useState } from 'react';
import './ClassData.css';

const ClassData = () => {
  const [selectedClass, setSelectedClass] = useState('10A');
  const [selectedView, setSelectedView] = useState('overview');

  const classes = [
    {
      id: '10A',
      name: 'Grade 10A',
      students: 32,
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'History'],
      performance: 85,
      attendance: 92
    },
    {
      id: '10B',
      name: 'Grade 10B',
      students: 28,
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Geography'],
      performance: 78,
      attendance: 89
    },
    {
      id: '9A',
      name: 'Grade 9A',
      students: 30,
      subjects: ['Mathematics', 'Science', 'English', 'Social Studies', 'Arts'],
      performance: 82,
      attendance: 94
    },
    {
      id: '11A',
      name: 'Grade 11A',
      students: 25,
      subjects: ['Advanced Math', 'Physics', 'Chemistry', 'Biology', 'English'],
      performance: 88,
      attendance: 87
    }
  ];

  const subjectPerformance = {
    '10A': [
      { subject: 'Mathematics', average: 87, trend: 'up', assignments: 12, tests: 3 },
      { subject: 'Physics', average: 82, trend: 'stable', assignments: 10, tests: 2 },
      { subject: 'Chemistry', average: 89, trend: 'up', assignments: 8, tests: 2 },
      { subject: 'English', average: 85, trend: 'down', assignments: 15, tests: 4 },
      { subject: 'History', average: 83, trend: 'up', assignments: 6, tests: 2 }
    ]
  };

  const attendanceData = {
    '10A': [
      { week: 'Week 1', present: 30, absent: 2, percentage: 94 },
      { week: 'Week 2', present: 28, absent: 4, percentage: 88 },
      { week: 'Week 3', present: 31, absent: 1, percentage: 97 },
      { week: 'Week 4', present: 29, absent: 3, percentage: 91 }
    ]
  };

  const currentClass = classes.find(c => c.id === selectedClass);

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'up': return '↗️';
      case 'down': return '↘️';
      case 'stable': return '➡️';
      default: return '➡️';
    }
  };

  const getTrendColor = (trend) => {
    switch(trend) {
      case 'up': return '#10b981';
      case 'down': return '#ef4444';
      case 'stable': return '#6b7280';
      default: return '#6b7280';
    }
  };

  return (
    <div className="class-data-page">
      <div className="class-data-header">
        <h1>Class Data Management</h1>
        <p>Analyze and manage detailed class performance and statistics</p>
      </div>

      <div className="class-selection">
        <div className="class-tabs">
          {classes.map((cls) => (
            <div
              key={cls.id}
              className={`class-tab ${selectedClass === cls.id ? 'active' : ''}`}
              onClick={() => setSelectedClass(cls.id)}
            >
              <span className="class-name">{cls.name}</span>
              <span className="class-students">{cls.students} students</span>
            </div>
          ))}
        </div>
      </div>

      <div className="class-overview">
        <div className="overview-stats">
          <div className="stat-item">
            <span className="stat-icon">👥</span>
            <div className="stat-content">
              <span className="stat-number">{currentClass.students}</span>
              <span className="stat-label">Total Students</span>
            </div>
          </div>
          
          <div className="stat-item">
            <span className="stat-icon">📚</span>
            <div className="stat-content">
              <span className="stat-number">{currentClass.subjects.length}</span>
              <span className="stat-label">Subjects</span>
            </div>
          </div>
          
          <div className="stat-item">
            <span className="stat-icon">📊</span>
            <div className="stat-content">
              <span className="stat-number">{currentClass.performance}%</span>
              <span className="stat-label">Avg Performance</span>
            </div>
          </div>
          
          <div className="stat-item">
            <span className="stat-icon">📅</span>
            <div className="stat-content">
              <span className="stat-number">{currentClass.attendance}%</span>
              <span className="stat-label">Attendance Rate</span>
            </div>
          </div>
        </div>
      </div>

      <div className="view-tabs">
        <button 
          className={`view-tab ${selectedView === 'overview' ? 'active' : ''}`}
          onClick={() => setSelectedView('overview')}
        >
          Overview
        </button>
        <button 
          className={`view-tab ${selectedView === 'subjects' ? 'active' : ''}`}
          onClick={() => setSelectedView('subjects')}
        >
          Subject Performance
        </button>
        <button 
          className={`view-tab ${selectedView === 'attendance' ? 'active' : ''}`}
          onClick={() => setSelectedView('attendance')}
        >
          Attendance Tracking
        </button>
      </div>

      <div className="class-content">
        {selectedView === 'overview' && (
          <div className="overview-content">
            <div className="subjects-list">
              <h3>Subjects Taught</h3>
              <div className="subjects-grid">
                {currentClass.subjects.map((subject, index) => (
                  <div key={index} className="subject-card">
                    <span className="subject-name">{subject}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="recent-activities">
              <h3>Recent Class Activities</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <span className="activity-icon">📝</span>
                  <div className="activity-details">
                    <span className="activity-title">Mathematics Test Scheduled</span>
                    <span className="activity-time">Tomorrow, 10:00 AM</span>
                  </div>
                </div>
                <div className="activity-item">
                  <span className="activity-icon">📋</span>
                  <div className="activity-details">
                    <span className="activity-title">Chemistry Assignment Due</span>
                    <span className="activity-time">Friday, 5:00 PM</span>
                  </div>
                </div>
                <div className="activity-item">
                  <span className="activity-icon">👨‍🏫</span>
                  <div className="activity-details">
                    <span className="activity-title">Parent-Teacher Meeting</span>
                    <span className="activity-time">Next Monday, 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedView === 'subjects' && (
          <div className="subjects-performance">
            <h3>Subject-wise Performance Analysis</h3>
            <div className="performance-table">
              <div className="table-header">
                <span>Subject</span>
                <span>Average Score</span>
                <span>Trend</span>
                <span>Assignments</span>
                <span>Tests</span>
                <span>Action</span>
              </div>
              {(subjectPerformance[selectedClass] || []).map((subject, index) => (
                <div key={index} className="table-row">
                  <span className="subject-name">{subject.subject}</span>
                  <span className="average-score">{subject.average}%</span>
                  <span 
                    className="trend-indicator"
                    style={{ color: getTrendColor(subject.trend) }}
                  >
                    {getTrendIcon(subject.trend)} {subject.trend}
                  </span>
                  <span className="assignments-count">{subject.assignments}</span>
                  <span className="tests-count">{subject.tests}</span>
                  <button className="view-details-btn">View Details</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedView === 'attendance' && (
          <div className="attendance-tracking">
            <h3>Weekly Attendance Overview</h3>
            <div className="attendance-chart">
              {(attendanceData[selectedClass] || []).map((week, index) => (
                <div key={index} className="attendance-week">
                  <div className="week-header">
                    <span className="week-name">{week.week}</span>
                    <span className="week-percentage">{week.percentage}%</span>
                  </div>
                  <div className="attendance-bar">
                    <div 
                      className="present-bar"
                      style={{ width: `${week.percentage}%` }}
                    ></div>
                  </div>
                  <div className="attendance-details">
                    <span className="present">Present: {week.present}</span>
                    <span className="absent">Absent: {week.absent}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="attendance-actions">
              <button className="btn-primary">Generate Attendance Report</button>
              <button className="btn-secondary">Mark Today's Attendance</button>
              <button className="btn-secondary">Send Absent Notifications</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassData;