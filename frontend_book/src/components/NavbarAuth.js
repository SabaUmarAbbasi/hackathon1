import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from '@docusaurus/router';
import clsx from 'clsx';

function NavbarAuth() {
  const { user, isAuthenticated, isLoading, logout } = useAuth();

  if (isLoading) {
    // Show loading state while checking auth status
    return (
      <div className="navbar__item">
        <span>Loading...</span>
      </div>
    );
  }

  if (isAuthenticated && user) {
    // Authenticated user - show profile dropdown and logout
    return (
      <div className="navbar__item dropdown dropdown--hoverable dropdown--right">
        <span className="navbar__link">
          {user.email}
        </span>
        <ul className="dropdown__menu">
          <li>
            <a
              href="#"
              className="dropdown__link"
              onClick={(e) => {
                e.preventDefault();
                logout();
              }}
            >
              Log Out
            </a>
          </li>
        </ul>
      </div>
    );
  } else {
    // Unauthenticated user - show login/signup links
    return (
      <div className="navbar__item">
        <div className="navbar__link">
          <Link to="/login" className="button button--sm button--outline button--primary margin-right--sm">
            Log In
          </Link>
          <Link to="/signup" className="button button--sm button--primary">
            Sign Up
          </Link>
        </div>
      </div>
    );
  }
}

export default NavbarAuth;