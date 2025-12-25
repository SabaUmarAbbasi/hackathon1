import React, { useState } from 'react';
import Layout from '@theme/Layout';
import { useAuth } from '../contexts/AuthContext';
import { Redirect } from '@docusaurus/router';
import clsx from 'clsx';

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
      const result = await login(formData.email, formData.password);

      if (result.success) {
        // Login successful - redirect to home or previous page
        const returnUrl = new URLSearchParams(window.location.search).get('returnUrl') || '/';
        window.location.href = returnUrl;
      } else {
        setErrors({ general: result.message || 'Login failed' });
      }
    } catch (error) {
      setErrors({ general: error.message || 'An error occurred during login' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Log In" description="Log in to your account for the AI-Native Textbook Platform">
      <main className="container margin-vert--lg">
        <div className="row">
          <div className="col col--6 col--offset-3">
            <div className="card">
              <div className="card__header">
                <h2>Log In to Your Account</h2>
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
                      placeholder="Enter your password"
                      required
                    />
                    {errors.password && (
                      <div className="form-error">{errors.password}</div>
                    )}
                  </div>

                  <div className="form-group margin-bottom--md">
                    <button
                      type="submit"
                      className="button button--primary button--lg"
                      disabled={loading}
                    >
                      {loading ? 'Logging In...' : 'Log In'}
                    </button>
                  </div>
                </form>
              </div>
              <div className="card__footer">
                <p>
                  Don't have an account? <a href="/signup">Sign up here</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

export default LoginPage;