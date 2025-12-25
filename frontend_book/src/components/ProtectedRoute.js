import React from 'react';
import { Redirect } from '@docusaurus/router';
import { useAuth } from '../contexts/AuthContext';

function ProtectedRoute({ children, redirectTo = '/login' }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    // Show loading state while checking auth status
    return (
      <div className="container margin-vert--lg">
        <div className="row">
          <div className="col col--6 col--offset-3">
            <div className="card">
              <div className="card__body text--center">
                <div className="margin-vert--md">
                  <div className="spinner-border" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
                <p>Checking authentication status...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // User is not authenticated, redirect to login
    const returnUrl = typeof window !== 'undefined' ? window.location.pathname : '/';
    return <Redirect to={`${redirectTo}?returnUrl=${encodeURIComponent(returnUrl)}`} />;
  }

  // User is authenticated, render the protected content
  return children;
}

export default ProtectedRoute;