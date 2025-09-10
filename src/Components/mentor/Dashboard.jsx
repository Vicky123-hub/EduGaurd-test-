import { Upload, Download, Plus, RefreshCw } from 'lucide-react';
import './Dashboard.css';
import { useAuth } from '../../contexts/AuthContext';
import { getTeacherDashboard, uploadCSV } from '../../utils/api';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState([
    { title: 'Total Students', value: '0', change: '+0%', color: '#4CAF50' },
    { title: 'At Risk Students', value: '0', change: '+0%', color: '#FF5722' },
    { title: 'Average Performance', value: '0%', change: '+0%', color: '#2196F3' },
    { title: 'Active Classes', value: '0', change: '0%', color: '#FF9800' }
  ]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { token } = useAuth();

  const fetchDashboard = async () => {
    setIsLoading(true);
    try {
      const res = await getTeacherDashboard(token);
      if (res.students) {
        setStudents(res.students);
        calculateStats(res.students);
        generateRecentActivities(res.students);
      }
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const generateRecentActivities = (studentData) => {
    const activities = studentData.slice(0, 4).map(student => ({
      student: student.student_id || student.name || 'Student',
      action: `Risk: ${student.Status || 'N/A'}`,
      time: 'Recently',
      type: student.Status && student.Status.toLowerCase().includes('risk') ? 'danger' : 'success'
    }));
    setRecentActivities(activities);
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      try {
        await uploadCSV(file, token);
        await fetchDashboard();
        alert('CSV uploaded and analyzed successfully!');
      } catch (error) {
        alert('Error uploading CSV.');
        console.error('Upload error:', error);
      }
    }
  };

  const exportToCSV = () => {
    if (students.length === 0) {
      alert('No data to export!');
      return;
    }
    const headers = Object.keys(students[0]).join(',');
    const csvContent = [
      headers,
      ...students.map(student => Object.values(student).join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'students_data.csv';
    link.click();
    window.URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="mentor-dashboard">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="mentor-dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Mentor Dashboard</h1>
            <p>No student data found. Please import a CSV file to get started.</p>
          </div>
          <div className="dashboard-actions">
            <label className="action-btn primary">
              <Upload size={16} />
              Import CSV
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mentor-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Mentor Dashboard</h1>
          <p>Welcome back! Here's what's happening with your students today.</p>
        </div>
        <div className="dashboard-actions">
          <label className="action-btn primary">
            <Upload size={16} />
            Import CSV
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </label>
          <button className="action-btn secondary" onClick={exportToCSV}>
            <Download size={16} />
            Export CSV
          </button>
          {/* AddSampleData and ClearData buttons can be added here if implemented */}
        </div>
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
            <div className="stat-description">Based on {students.length} records</div>
          </div>
        ))}
      </div>

      {/* Add more dashboard content here as needed */}
    </div>
  );
};


export default Dashboard;
