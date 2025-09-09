import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, Shield, BookOpen, User, Building } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const LoginPage = () => {
  const [role, setRole] = useState("student"); // default login role
  const [isRegistering, setIsRegistering] = useState(false); // New state for registration
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
    // Registration fields
    name: '',
    organization: ''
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
    
    if (isRegistering) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
      }
      if (!formData.organization) {
        newErrors.organization = 'Organization is required';
      }
    }
    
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
        name: isRegistering ? formData.name : formData.email.split('@')[0],
        role: role,
        id: Math.random().toString(36).substr(2, 9),
        ...(isRegistering && { organization: formData.organization })
      };

      login(userData);
      setIsLoading(false);

      if (role === "mentor") {
        navigate("/dashboard/mentor", { replace: true });
      } else {
        navigate("/dashboard/student", { replace: true });
      }
    }, 1200);
  };

  const toggleRegister = () => {
    setIsRegistering(!isRegistering);
    setErrors({});
    // Reset form data but keep email if switching back
    setFormData(prev => ({
      email: prev.email,
      password: '',
      rememberMe: prev.rememberMe,
      name: '',
      organization: ''
    }));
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

          {/* Role Selection - Only show for login, not registration */}
          {!isRegistering && (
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
          )}

          <h2 className="login-title">
            {isRegistering ? 'Mentor Registration' : `${role.charAt(0).toUpperCase() + role.slice(1)} Login`}
          </h2>
          
          <p className="login-subtitle">
            {isRegistering 
              ? 'Create your mentor account to join EduGuard' 
              : 'Enter your credentials to access your account'
            }
          </p>

          <form onSubmit={handleSubmit} className="form">
            {/* Registration Fields - Only show for mentor registration */}
            {isRegistering && (
              <>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      disabled={isLoading}
                      className={errors.name ? 'error-input' : ''}
                    />
                    <User className="input-icon" />
                  </div>
                  {errors.name && <p className="error">{errors.name}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="organization">Organization</label>
                  <div className="input-wrapper">
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Enter your organization/school"
                      disabled={isLoading}
                      className={errors.organization ? 'error-input' : ''}
                    />
                    <Building className="input-icon" />
                  </div>
                  {errors.organization && <p className="error">{errors.organization}</p>}
                </div>
              </>
            )}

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

            {/* Remember Me - Only show for login */}
            {!isRegistering && (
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
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="login-btn"
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner"></span>
                  {isRegistering ? 'Registering...' : 'Logging in...'}
                </>
              ) : (
                isRegistering ? 'Register' : 'Login'
              )}
            </button>
          </form>

          {/* Toggle between login and register */}
          <div className="auth-toggle">
            {isRegistering ? (
              <p>
                Already have an account?{' '}
                <button type="button" onClick={toggleRegister} className="toggle-link">
                  Login here
                </button>
              </p>
            ) : role === "mentor" ? (
              <p>
                New mentor?{' '}
                <button type="button" onClick={toggleRegister} className="toggle-link">
                  Register here
                </button>
              </p>
            ) : (
              <div className="demo-credentials">
                <p>Demo: Use any email and password (min 6 chars)</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;