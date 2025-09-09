import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, Shield, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const LoginPage = () => {
  const [role, setRole] = useState("student"); // default login role
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  // In your handleSubmit function in Login.jsx:
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const userData = {
        email: formData.email,
        name: formData.email.split('@')[0],
        role: role,
        id: Math.random().toString(36).substr(2, 9)
      };

      login(userData);
      setIsLoading(false);

      // CORRECTED: Use route paths, not file paths
      if (role === "mentor") {
        navigate("/dashboard/mentor", { replace: true });
      } else {
        navigate("/dashboard/student", { replace: true });
      }
    }, 1200);
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Left Side */}
        <div className="left-side">
          <div className="logo-box">
            <BookOpen className="logo-icon" />
          </div>
          <h1 className="left-title">Join <span>EduGuard</span></h1>
          <h1 className="left-subtitle">and Transform Education</h1>
        </div>

        {/* Right Side */}
        <div className="right-side">
          <div className="project-header">
            <div className="project-icon">
              <Shield />
            </div>
            <h2 className="project-name">EduGuard</h2>
            <p className="project-tagline">Securing Educational Excellence</p>
          </div>

          {/* Role Selection */}
          <div className="role-tabs">
            <button
              className={role === "mentor" ? "active" : ""}
              onClick={() => setRole("mentor")}
              type="button"
            >
              Mentor
            </button>
            <button
              className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}
              type="button"
            >
              Student
            </button>
          </div>

          <h2 className="login-title">{role.charAt(0).toUpperCase() + role.slice(1)} Login</h2>
          <p className="login-subtitle">Enter your credentials to access your account</p>

          <form onSubmit={handleSubmit} className="form">
            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  disabled={isLoading}
                  className={errors.email ? 'error-input' : ''}
                />
                <Mail className="input-icon" />
              </div>
              {errors.email && <p className="error">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  disabled={isLoading}
                  className={errors.password ? 'error-input' : ''}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="eye-btn"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
              {errors.password && <p className="error">{errors.password}</p>}
            </div>

            {/* Remember Me */}
            <div className="checkbox">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                disabled={isLoading}
              />
              <label htmlFor="rememberMe">Remember me</label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="login-btn"
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          {/* Demo Credentials Hint */}
          <div className="demo-credentials">
            <p>Demo: Use any email and password (min 6 chars)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;