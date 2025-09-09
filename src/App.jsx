import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './pages/Login'
import Layout from './components/common/Layout'
import ProtectedRoute from './components/common/ProtectedRoute'
import StudentDashboard from './components/student/Dashboard'
import MentorDashboard from './components/mentor/Dashboard'
import RiskAnalysis from './components/mentor/RiskAnalysis'
import Students from './components/mentor/Students'
import Reports from './components/mentor/Reports'
import ClassData from './components/mentor/ClassData'
import Announcements from './components/mentor/Announcements'
import StudentRiskProfile from './components/student/RiskProfile'
import PerformanceCharts from './components/student/PerformanceCharts'
import StudentAnnouncements from './components/student/Announcements'
import AICounseling from './components/student/AICounseling'
import './App.css'

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={
        user ? <Navigate to={user.role === 'mentor' ? '/dashboard/mentor' : '/dashboard/student'} /> : <Login />
      } />
      <Route path="/" element={<Navigate to="/login" />} />
      
      {/* Mentor Routes */}
      <Route path="/dashboard/mentor" element={
        <ProtectedRoute allowedRoles={['mentor']}>
          <Layout>
            <MentorDashboard />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/risk-analysis" element={
        <ProtectedRoute allowedRoles={['mentor']}>
          <Layout>
            <RiskAnalysis />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/students" element={
        <ProtectedRoute allowedRoles={['mentor']}>
          <Layout>
            <Students />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/reports" element={
        <ProtectedRoute allowedRoles={['mentor']}>
          <Layout>
            <Reports />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/class-data" element={
        <ProtectedRoute allowedRoles={['mentor']}>
          <Layout>
            <ClassData />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/mentor-announcements" element={
        <ProtectedRoute allowedRoles={['mentor']}>
          <Layout>
            <Announcements />
          </Layout>
        </ProtectedRoute>
      } />
      
      {/* Student Routes */}
      <Route path="/dashboard/student" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentDashboard />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/risk-profile" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentRiskProfile />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/performance" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <PerformanceCharts />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/student-announcements" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <StudentAnnouncements />
          </Layout>
        </ProtectedRoute>
      } />
      <Route path="/ai-counseling" element={
        <ProtectedRoute allowedRoles={['student']}>
          <Layout>
            <AICounseling />
          </Layout>
        </ProtectedRoute>
      } />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App