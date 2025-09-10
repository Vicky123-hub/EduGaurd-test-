import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getMentorDashboard } from '../../utils/api';
import './RiskAnalysis.css';

const RiskAnalysis = () => {
  const [selectedRiskLevel, setSelectedRiskLevel] = useState('all');
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    if (token) {
      fetchStudents();
    }
  }, [token]);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const res = await getMentorDashboard(token);
      if (res.students) {
        setStudents(res.students);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const mapRiskLevel = (status) => {
    if (!status) return 'unknown';
    const statusLower = status.toLowerCase();
    if (statusLower.includes('high risk')) return 'high';
    if (statusLower.includes('at risk')) return 'medium';
    if (statusLower.includes('safe')) return 'low';
    return 'unknown';
  };

  const generateRiskFactors = (student) => {
    const factors = [];
    if (student.Attendance < 75) factors.push('Poor Attendance');
    if (student.Score_100 < 60) factors.push('Academic Performance');
    if (student.Fee_Status === 'Unpaid') factors.push('Fee Payment Issues');
    if (student.Extra_Activity === 'No') factors.push('No Extracurricular Activities');
    if (student.behavior && student.behavior.includes('aggressive')) factors.push('Behavioral Issues');
    if (student.behavior && student.behavior.includes('withdrawn')) factors.push('Social Integration');
    
    return factors.length > 0 ? factors : ['General Academic Monitoring'];
  };

  const riskStudents = students.map(student => {
    const studentId = student.student_id || student.ID;
    const riskLevel = mapRiskLevel(student.Status);
    const riskScore = student.Dropout_Probability ? Math.round(student.Dropout_Probability * 100) : 0;
    
    return {
      id: studentId,
      name: student.name || `Student ${studentId}`,
      grade: student.department || 'N/A',
      riskLevel: riskLevel,
      riskScore: riskScore,
      factors: generateRiskFactors(student),
      lastUpdate: 'Recently',
      student: student
    };
  });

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