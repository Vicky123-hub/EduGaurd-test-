import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    { title: 'Total Students', value: '145', change: '+12%', color: '#4CAF50' },
    { title: 'At Risk Students', value: '23', change: '+5%', color: '#FF5722' },
    { title: 'Average Performance', value: '78.5%', change: '+3.2%', color: '#2196F3' },
    { title: 'Active Classes', value: '8', change: '0%', color: '#FF9800' }
  ];

  const recentActivities = [
    { student: 'John Smith', action: 'Submitted assignment late', time: '2 hours ago', type: 'warning' },
    { student: 'Emma Davis', action: 'Excellent test performance', time: '4 hours ago', type: 'success' },
    { student: 'Mike Wilson', action: 'Missed 3 classes this week', time: '1 day ago', type: 'danger' },
    { student: 'Sarah Johnson', action: 'Requested help session', time: '1 day ago', type: 'info' }
  ];

  return (
    <div className="mentor-dashboard">
      <div className="dashboard-header">
        <h1>Mentor Dashboard</h1>
        <p>Welcome back! Here's what's happening with your students today.</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <h3>{stat.title}</h3>
              <span className="stat-change" style={{ color: stat.color }}>
                {stat.change}
              </span>
            </div>
            <div className="stat-value" style={{ color: stat.color }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="recent-activities">
          <h2>Recent Activities</h2>
          <div className="activities-list">
            {recentActivities.map((activity, index) => (
              <div key={index} className={`activity-item ${activity.type}`}>
                <div className="activity-content">
                  <span className="student-name">{activity.student}</span>
                  <span className="activity-action">{activity.action}</span>
                </div>
                <span className="activity-time">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <button className="action-btn primary">Create Announcement</button>
            <button className="action-btn secondary">Generate Report</button>
            <button className="action-btn success">Schedule Meeting</button>
            <button className="action-btn warning">Send Alert</button>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Dashboard;