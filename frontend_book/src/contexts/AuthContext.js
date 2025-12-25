import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { login as apiLogin, register as apiRegister } from '../services/auth';

const API_URL = "http://localhost:8000"; // direct string, no env

const AuthContext = createContext();

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // For cookie-based tokens, we'll make a request to verify authentication status
    // Since the token is in a cookie, it will be sent automatically with the request
    fetch(`${API_URL}/auth/profile`, {
      method: 'GET',
      credentials: 'include', // Include cookies in the request
    })
      .then(response => response.json())
      .then(response => {
        if (response.success) {
          dispatch({
            type: 'SET_USER',
            payload: response.profile
          });
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: {
              user: response.profile,
              token: 'cookie_token'  // Placeholder since token is in cookie
            }
          });
        } else {
          // User is not authenticated, clear state
          dispatch({ type: 'LOGOUT' });
        }
      })
      .catch(() => {
        // Error verifying token, clear state
        dispatch({ type: 'LOGOUT' });
      });
  }, []);

  // Check authentication state periodically to handle token expiration
  useEffect(() => {
    const interval = setInterval(() => {
      if (state.isAuthenticated) {
        // Make a request to check if we're still authenticated
        // The cookie will be sent automatically with the request
        fetch(`${API_URL}/auth/profile`, {
          method: 'GET',
          credentials: 'include', // Include cookies in the request
        })
          .then(response => response.json())
          .then(response => {
            if (!response.success) {
              // Token is invalid/expired, log out
              dispatch({ type: 'LOGOUT' });
            }
          })
          .catch(() => {
            // Error verifying token, log out
            dispatch({ type: 'LOGOUT' });
          });
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [state.isAuthenticated]);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await apiLogin(email, password);
      if (response.success) {
        // Store refresh token in localStorage (access token is in cookie)
        if (response.refresh_token) {
          localStorage.setItem('refresh_token', response.refresh_token);
        }

        // Get user profile to set in state
        const profileResponse = await fetch(`${API_URL}/auth/profile`, {
          method: 'GET',
          credentials: 'include', // Include cookies in the request
        }).then(response => response.json());

        if (profileResponse.success) {
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: {
              user: profileResponse.profile,
              token: 'cookie_token'  // Token is stored in cookie
            }
          });
          return { success: true, user: profileResponse.profile };
        } else {
          dispatch({ type: 'LOGIN_FAILURE' });
          return { success: false, message: 'Could not fetch user profile' };
        }
      } else {
        dispatch({ type: 'LOGIN_FAILURE' });
        return { success: false, message: response.message || 'Login failed' };
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return { success: false, message: error.message || 'Login failed' };
    }
  };

  const register = async (email, password, softwareExperience, hardwareExperience) => {
    dispatch({ type: 'LOGIN_START' });

    try {
      const response = await apiRegister({email, password, software_experience: softwareExperience, hardware_experience: hardwareExperience});
      if (response.success) {
        // Store refresh token in localStorage (access token is in cookie)
        if (response.refresh_token) {
          localStorage.setItem('refresh_token', response.refresh_token);
        }

        // Get user profile to set in state
        const profileResponse = await fetch(`${API_URL}/auth/profile`, {
          method: 'GET',
          credentials: 'include', // Include cookies in the request
        }).then(response => response.json());

        if (profileResponse.success) {
          dispatch({
            type: 'LOGIN_SUCCESS',
            payload: {
              user: profileResponse.profile,
              token: 'cookie_token'  // Token is stored in cookie
            }
          });
          return { success: true, user: profileResponse.profile };
        } else {
          dispatch({ type: 'LOGIN_FAILURE' });
          return { success: false, message: 'Could not fetch user profile' };
        }
      } else {
        dispatch({ type: 'LOGIN_FAILURE' });
        return { success: false, message: response.message || 'Registration failed' };
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return { success: false, message: error.message || 'Registration failed' };
    }
  };

  const logout = async () => {
    try {
      // Call the logout endpoint to clear the server-side session/cookie
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include', // Include cookies in the request
        headers: {
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      // Even if the logout API call fails, still clear the local state
      console.error('Logout API call failed:', error);
    }

    // Clear the refresh token from localStorage
    localStorage.removeItem('refresh_token');
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = async (softwareExperience, hardwareExperience) => {
    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        credentials: 'include', // Include cookies in the request
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          software_experience: softwareExperience,
          hardware_experience: hardwareExperience,
        }),
      }).then(response => response.json());

      if (response.success) {
        // Update user in context
        const updatedUser = { ...state.user, software_experience: softwareExperience, hardware_experience: hardwareExperience };
        dispatch({
          type: 'SET_USER',
          payload: updatedUser
        });
        return { success: true, profile: response.profile };
      } else {
        return { success: false, message: response.message || 'Profile update failed' };
      }
    } catch (error) {
      return { success: false, message: error.message || 'Profile update failed' };
    }
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
  };

  const handleTokenRefresh = async () => {
    try {
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const formData = new FormData();
      formData.append('refresh_token', refreshToken);

      const response = await fetch(`${API_URL}/auth/token/refresh`, {
        method: 'POST',
        credentials: 'include', // Include cookies in the request
        body: formData,
      }).then(response => response.json());

      if (!response.success) {
        // Refresh failed, log out
        localStorage.removeItem('refresh_token');
        dispatch({ type: 'LOGOUT' });
      } else {
        // Update tokens in storage
        localStorage.setItem('refresh_token', response.refresh_token);
      }
    } catch (error) {
      // Error refreshing token, log out
      localStorage.removeItem('refresh_token');
      dispatch({ type: 'LOGOUT' });
    }
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};