import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import { useAuth } from '../contexts/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import clsx from 'clsx';

function ProfilePage() {
  const { user, updateProfile, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    softwareExperience: 'beginner',
    hardwareExperience: 'beginner',
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        softwareExperience: user.software_experience || 'beginner',
        hardwareExperience: user.hardware_experience || 'beginner',
      });
    }
  }, [user]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrors({});

    try {
      const result = await updateProfile(
        formData.softwareExperience,
        formData.hardwareExperience
      );

      if (result.success) {
        setSuccessMessage('Profile updated successfully!');
      } else {
        setErrors({ general: result.message || 'Failed to update profile' });
      }
    } catch (error) {
      setErrors({ general: error.message || 'An error occurred while updating profile' });
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Layout title="Loading Profile" description="Loading your profile information">
        <main className="container margin-vert--lg">
          <div className="row">
            <div className="col col--6 col--offset-3">
              <div className="card">
                <div className="card__body text--center">
                  <div className="margin-vert--md">
                    <div className="spinner-border" role="status">
                      <span className="sr-only">Loading...</span>
                    </div>
                  </div>
                  <p>Loading profile...</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  return (
    <ProtectedRoute>
      <Layout title="Profile Management" description="Manage your profile information">
        <main className="container margin-vert--lg">
          <div className="row">
            <div className="col col--6 col--offset-3">
              <div className="card">
                <div className="card__header">
                  <h2>Your Profile</h2>
                </div>
                <div className="card__body">
                  <form onSubmit={handleSubmit}>
                    {errors.general && (
                      <div className="alert alert--danger" role="alert">
                        {errors.general}
                      </div>
                    )}
                    {successMessage && (
                      <div className="alert alert--success" role="alert">
                        {successMessage}
                      </div>
                    )}

                    <div className="form-group margin-bottom--md">
                      <label htmlFor="softwareExperience">Software Experience Level</label>
                      <select
                        id="softwareExperience"
                        name="softwareExperience"
                        value={formData.softwareExperience}
                        onChange={handleChange}
                        className={clsx('form-control', { 'is-invalid': errors.softwareExperience })}
                        disabled={loading}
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
                        disabled={loading}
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
                        {loading ? 'Updating Profile...' : 'Update Profile'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </main>
      </Layout>
    </ProtectedRoute>
  );
}

export default ProfilePage;