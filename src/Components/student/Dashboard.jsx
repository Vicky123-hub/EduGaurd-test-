import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, BookOpen, Clock, Award } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getStudentDashboard } from '../../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const { studentId } = useParams();
  const { token } = useAuth();
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
    // eslint-disable-next-line
  }, [studentId]);

  const fetchStudent = async () => {
    setIsLoading(true);
    try {
      const res = await getStudentDashboard(studentId, token);
      if (res.student) setStudent(res.student);
    } catch (error) {
      setStudent(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (status) => {
    if (!status) return '#888';
    if (status.toLowerCase().includes('not')) return '#4ade80';
    if (status.toLowerCase().includes('risk')) return '#ef4444';
    return '#fbbf24';
  };

  if (isLoading) {
    return <div className="dashboard"><div className="loading">Loading...</div></div>;
  }
  if (!student) {
    return <div className="dashboard"><div className="error">Student data not found.</div></div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Track your academic progress and performance</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: getRiskColor(student.Status) }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <h3>Risk Status</h3>
            <p className="stat-value" style={{ color: getRiskColor(student.Status) }}>
              {student.Status || 'N/A'}
            </p>
            <span className="stat-badge">{student.Dropout_Probability ? `${(student.Dropout_Probability * 100).toFixed(1)}%` : 'N/A'}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon attendance">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <h3>Attendance</h3>
            <p className="stat-value">{student.Attendance || 'N/A'}%</p>
            <span className="stat-change positive"></span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon grades">
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <h3>Score</h3>
            <p className="stat-value">{student.Score_100 || 'N/A'}%</p>
            <span className="stat-change positive"></span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon activities">
            <Award size={24} />
          </div>
          <div className="stat-content">
            <h3>Recommendation</h3>
            <p className="stat-value">{student.Recommendation || 'N/A'}</p>
            <span className="stat-badge"></span>
          </div>
        </div>
      </div>

      {/* You can add more charts or details here as needed */}
    </div>
  );
};

export default Dashboard;