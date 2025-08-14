import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Eye, EyeOff, Briefcase, Sparkles, ArrowRight, User, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './registerPage.css';

interface RegisterFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  userType: 'freelancer' | 'client';
  agreeToTerms: boolean;
  subscribeNewsletter: boolean;
}

const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'freelancer',
    agreeToTerms: false,
    subscribeNewsletter: true
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const BASE_URL = import.meta.env.VITE_APP_API_URL;
  const navigate = useNavigate();

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (toast) {
      timer = setTimeout(() => {
        setToast(null);
        if (toast.type === 'success') {
          navigate('/login');
        }
      }, 3000);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [toast, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setToast({ message: 'Passwords do not match!', type: 'error' });
      return;
    }
    if (!formData.agreeToTerms) {
      setToast({ message: 'Please agree to the terms and conditions!', type: 'error' });
      return;
    }

    setIsLoading(true);

    try {
      await axios.post(`${BASE_URL}/auth/signup`, formData);
      setToast({ message: `Registration successful! Welcome ${formData.firstName}!`, type: 'success' });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
      setToast({ message: errorMessage, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return '#ef4444';
    if (passwordStrength <= 3) return '#f59e0b';
    return '#10b981';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 1) return 'Weak';
    if (passwordStrength <= 3) return 'Medium';
    return 'Strong';
  };

  return (
    <div className="register-container">
      {/* Toast Notifications */}
      {toast && (
        <div className="toast">
          <div className={`alert ${toast.type === 'success' ? 'alert-success' : 'alert-error'}`}>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Refined Background Animation */}
      <div className="animated-background">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="floating-element" />
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Side - Branding */}
        <div className="branding-panel">
          <div className="pattern-overlay" />
          
          <div className="branding-content">
            <div className="brand-header">
              <div className="brand-icon">
                <Briefcase className="w-6 h-6" />
                <Sparkles className="sparkle-icon w-3 h-3" />
              </div>
              <h1 className="brand-title">FreezyGig</h1>
            </div>
            
            <div className="brand-description">
              <h2 className="main-title">Join Our Community!</h2>
              <p className="subtitle">
                Start your journey with thousands of talented professionals and exciting opportunities. 
                Create your account and unlock endless possibilities.
              </p>
            </div>

            <div className="features-list">
              {[
                { icon: '🎯', text: 'Find Perfect Matches' },
                { icon: '💎', text: 'Premium Opportunities' },
                { icon: '🌟', text: 'Build Your Reputation' }
              ].map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-emoji">{feature.icon}</div>
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="form-panel">
          <div className="form-container">
            <div className="form-header">
              <h3 className="form-title">Create Account</h3>
              <p className="form-subtitle">Fill in your details to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="form">
              {/* Name Fields */}
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="John"
                    required
                    autoComplete="given-name"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Doe"
                    required
                    autoComplete="family-name"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="john@example.com"
                  required
                  autoComplete="email"
                />
              </div>

              {/* User Type */}
              <div className="form-group">
                <label className="form-label">I want to</label>
                <div className="user-type-options">
                  {[
                    { value: 'freelancer', label: 'Work as Freelancer', icon: User },
                    { value: 'client', label: 'Hire Talent', icon: UserCheck }
                  ].map(({ value, label, icon: Icon }) => (
                    <label key={value} className={`user-type-option ${formData.userType === value ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="userType"
                        value={value}
                        checked={formData.userType === value}
                        onChange={handleInputChange}
                      />
                      <Icon className="user-type-icon w-4 h-4" />
                      <span className="user-type-label">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Password */}
              <div className="form-group">
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="form-input password-input"
                    placeholder="Enter your password"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {formData.password && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div 
                        className="strength-fill"
                        style={{
                          width: `${(passwordStrength / 5) * 100}%`,
                          background: getPasswordStrengthColor()
                        }}
                      />
                    </div>
                    <span 
                      className="strength-text"
                      style={{ color: getPasswordStrengthColor() }}
                    >
                      {getPasswordStrengthText()}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label className="form-label">Confirm Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`form-input password-input ${
                      formData.confirmPassword && formData.password !== formData.confirmPassword ? 'password-error' : ''
                    }`}
                    placeholder="Confirm your password"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="password-toggle"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <span className="error-message">
                    Passwords do not match
                  </span>
                )}
              </div>

              {/* Checkboxes */}
              <div className="checkbox-group">
                <label className="checkbox-item">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    className="checkbox"
                    required
                  />
                  <span className="checkbox-label">
                    I agree to the{' '}
                    <a href="#" className="link">Terms of Service</a>{' '}
                    and{' '}
                    <a href="#" className="link">Privacy Policy</a>
                  </span>
                </label>

                <label className="checkbox-item">
                  <input
                    type="checkbox"
                    name="subscribeNewsletter"
                    checked={formData.subscribeNewsletter}
                    onChange={handleInputChange}
                    className="checkbox"
                  />
                  <span className="checkbox-label">
                    Subscribe to our newsletter for updates and tips
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="submit-button"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="signup-link">
                <span>Already have an account? </span>
                <a href="/login" className="link">Sign in now</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;