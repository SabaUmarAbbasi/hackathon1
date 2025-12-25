import React, { useState } from 'react';
import Layout from '@theme/Layout';
import { useAuth } from '../contexts/AuthContext';
import { Redirect } from '@docusaurus/router';
import clsx from 'clsx';

function SignupPage() {
  const { register, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    softwareExperience: 'beginner',
    hardwareExperience: 'beginner',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Redirect to="/" />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Experience level validation
    if (!['beginner', 'intermediate', 'advanced'].includes(formData.softwareExperience)) {
      newErrors.softwareExperience = 'Please select a valid software experience level';
    }

    if (!['beginner', 'intermediate', 'advanced'].includes(formData.hardwareExperience)) {
      newErrors.hardwareExperience = 'Please select a valid hardware experience level';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const result = await register(
        formData.email,
        formData.password,
        formData.softwareExperience,
        formData.hardwareExperience
      );

      if (result.success) {
        // Registration successful - user is now logged in
        window.location.href = '/'; // Redirect to home page
      } else {
        setErrors({ general: result.message || 'Registration failed' });
      }
    } catch (error) {
      setErrors({ general: error.message || 'An error occurred during registration' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Sign Up" description="Create an account for the AI-Native Textbook Platform">
      <main className="container margin-vert--lg">
        <div className="row">
          <div className="col col--6 col--offset-3">
            <div className="card">
              <div className="card__header">
                <h2>Create an Account</h2>
              </div>
              <div className="card__body">
                <form onSubmit={handleSubmit}>
                  {errors.general && (
                    <div className="alert alert--danger" role="alert">
                      {errors.general}
                    </div>
                  )}

                  <div className="form-group margin-bottom--md">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={clsx('form-control', { 'is-invalid': errors.email })}
                      placeholder="your@email.com"
                      required
                    />
                    {errors.email && (
                      <div className="form-error">{errors.email}</div>
                    )}
                  </div>

                  <div className="form-group margin-bottom--md">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={clsx('form-control', { 'is-invalid': errors.password })}
                      placeholder="Enter a strong password"
                      required
                    />
                    {errors.password && (
                      <div className="form-error">{errors.password}</div>
                    )}
                    <div className="form-hint">
                      Password must be at least 8 characters and contain uppercase, lowercase, and number
                    </div>
                  </div>

                  <div className="form-group margin-bottom--md">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={clsx('form-control', { 'is-invalid': errors.confirmPassword })}
                      placeholder="Confirm your password"
                      required
                    />
                    {errors.confirmPassword && (
                      <div className="form-error">{errors.confirmPassword}</div>
                    )}
                  </div>

                  <div className="form-group margin-bottom--md">
                    <label htmlFor="softwareExperience">Software Experience Level</label>
                    <select
                      id="softwareExperience"
                      name="softwareExperience"
                      value={formData.softwareExperience}
                      onChange={handleChange}
                      className={clsx('form-control', { 'is-invalid': errors.softwareExperience })}
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                    {errors.softwareExperience && (
                      <div className="form-error">{errors.softwareExperience}</div>
                    )}
                  </div>

                  <div className="form-group margin-bottom--md">
                    <label htmlFor="hardwareExperience">Hardware/Robotics Experience Level</label>
                    <select
                      id="hardwareExperience"
                      name="hardwareExperience"
                      value={formData.hardwareExperience}
                      onChange={handleChange}
                      className={clsx('form-control', { 'is-invalid': errors.hardwareExperience })}
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                    {errors.hardwareExperience && (
                      <div className="form-error">{errors.hardwareExperience}</div>
                    )}
                  </div>

                  <div className="form-group margin-bottom--md">
                    <button
                      type="submit"
                      className="button button--primary button--lg"
                      disabled={loading}
                    >
                      {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                  </div>
                </form>
              </div>
              <div className="card__footer">
                <p>
                  Already have an account? <a href="/login">Log in here</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

export default SignupPage;