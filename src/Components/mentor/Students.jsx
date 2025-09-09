import React, { useState } from 'react';
import './Students.css';

const Students = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGrade, setFilterGrade] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const students = [
    {
      id: 1,
      name: 'Alex Johnson',
      grade: '10A',
      rollNumber: '2024001',
      email: 'alex.johnson@school.edu',
      phone: '+1234567890',
      status: 'active',
      attendance: 92,
      avgGrade: 85,
      lastActive: '2 hours ago',
      riskLevel: 'low'
    },
    {
      id: 2,
      name: 'Sarah Martinez',
      grade: '9B',
      rollNumber: '2024002',
      email: 'sarah.martinez@school.edu',
      phone: '+1234567891',
      status: 'active',
      attendance: 78,
      avgGrade: 72,
      lastActive: '1 day ago',
      riskLevel: 'medium'
    },
    {
      id: 3,
      name: 'Mike Wilson',
      grade: '11A',
      rollNumber: '2024003',
      email: 'mike.wilson@school.edu',
      phone: '+1234567892',
      status: 'inactive',
      attendance: 65,
      avgGrade: 68,
      lastActive: '1 week ago',
      riskLevel: 'high'
    },
    {
      id: 4,
      name: 'Emma Davis',
      grade: '10B',
      rollNumber: '2024004',
      email: 'emma.davis@school.edu',
      phone: '+1234567893',
      status: 'active',
      attendance: 95,
      avgGrade: 91,
      lastActive: '30 minutes ago',
      riskLevel: 'low'
    },
    {
      id: 5,
      name: 'James Brown',
      grade: '9A',
      rollNumber: '2024005',
      email: 'james.brown@school.edu',
      phone: '+1234567894',
      status: 'active',
      attendance: 88,
      avgGrade: 79,
      lastActive: '5 hours ago',
      riskLevel: 'low'
    }
  ];

  const grades = ['all', '9A', '9B', '10A', '10B', '11A'];
  const statuses = ['all', 'active', 'inactive'];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNumber.includes(searchTerm);
    const matchesGrade = filterGrade === 'all' || student.grade === filterGrade;
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus;
    
    return matchesSearch && matchesGrade && matchesStatus;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? '#10b981' : '#6b7280';
  };

  const getRiskColor = (level) => {
    switch(level) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div className="students-page">
      <div className="students-header">
        <h1>Students Management</h1>
        <p>View and manage all students in your classes</p>
      </div>

      <div className="students-controls">
        <div className="search-filters">
          <input
            type="text"
            placeholder="Search by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Grades</option>
            {grades.slice(1).map(grade => (
              <option key={grade} value={grade}>Grade {grade}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            {statuses.slice(1).map(status => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <button className="add-student-btn">Add New Student</button>
      </div>

      <div className="students-stats">
        <div className="stat-card">
          <span className="stat-number">{students.length}</span>
          <span className="stat-label">Total Students</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{students.filter(s => s.status === 'active').length}</span>
          <span className="stat-label">Active Students</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{Math.round(students.reduce((acc, s) => acc + s.attendance, 0) / students.length)}%</span>
          <span className="stat-label">Avg Attendance</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{Math.round(students.reduce((acc, s) => acc + s.avgGrade, 0) / students.length)}%</span>
          <span className="stat-label">Avg Grade</span>
        </div>
      </div>

      <div className="students-table">
        <div className="table-header">
          <div className="header-cell">Student</div>
          <div className="header-cell">Grade</div>
          <div className="header-cell">Contact</div>
          <div className="header-cell">Performance</div>
          <div className="header-cell">Status</div>
          <div className="header-cell">Actions</div>
        </div>

        <div className="table-body">
          {filteredStudents.map((student) => (
            <div key={student.id} className="table-row">
              <div className="student-cell">
                <div className="student-avatar">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="student-info">
                  <div className="student-name">{student.name}</div>
                  <div className="student-roll">Roll: {student.rollNumber}</div>
                </div>
              </div>
              
              <div className="grade-cell">
                <span className="grade-badge">{student.grade}</span>
              </div>
              
              <div className="contact-cell">
                <div className="contact-email">{student.email}</div>
                <div className="contact-phone">{student.phone}</div>
              </div>
              
              <div className="performance-cell">
                <div className="performance-item">
                  <span className="perf-label">Attendance:</span>
                  <span className="perf-value">{student.attendance}%</span>
                </div>
                <div className="performance-item">
                  <span className="perf-label">Average:</span>
                  <span className="perf-value">{student.avgGrade}%</span>
                </div>
              </div>
              
              <div className="status-cell">
                <div className="status-indicators">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(student.status) }}
                  >
                    {student.status}
                  </span>
                  <span 
                    className="risk-indicator"
                    style={{ backgroundColor: getRiskColor(student.riskLevel) }}
                    title={`${student.riskLevel} risk`}
                  >
                    {student.riskLevel[0].toUpperCase()}
                  </span>
                </div>
                <div className="last-active">
                  Last: {student.lastActive}
                </div>
              </div>
              
              <div className="actions-cell">
                <button className="action-btn view-btn">View</button>
                <button className="action-btn edit-btn">Edit</button>
                <button className="action-btn more-btn">⋯</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {filteredStudents.length === 0 && (
        <div className="no-results">
          <p>No students found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Students;