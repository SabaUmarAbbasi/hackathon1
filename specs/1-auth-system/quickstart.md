# Quickstart Guide: Authentication System

## Setup

### Prerequisites
- Node.js 18+
- Python 3.9+
- FastAPI
- Better Auth
- Neon Postgres database

### Environment Variables
```bash
# Database
DATABASE_URL="your-neon-postgres-connection-string"

# Authentication
AUTH_SECRET="your-secure-authentication-secret"
NEXTAUTH_URL="http://localhost:3000"  # or your production URL

# Frontend
REACT_APP_API_BASE_URL="http://localhost:8000/api"  # or your backend URL
```

## Installation

### Backend Setup
1. Install FastAPI and dependencies:
```bash
pip install fastapi uvicorn python-multipart bcrypt passlib[bcrypt] pydantic python-jose[cryptography] psycopg2-binary
```

2. Set up the database models and authentication service

3. Start the backend server:
```bash
uvicorn main:app --reload --port 8000
```

### Frontend Setup
1. Install Better Auth client:
```bash
npm install better-auth @better-auth/react
```

2. Configure the auth client in your Docusaurus application

3. Create login and signup pages

## Basic Usage

### Register a New User
```javascript
// Frontend registration call
const registerUser = async (userData) => {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return response.json();
};
```

### Login a User
```javascript
// Frontend login call
const loginUser = async (credentials) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });
  return response.json();
};
```

### Access Protected Content
```javascript
// Include auth token in requests to protected endpoints
const getProtectedContent = async (token) => {
  const response = await fetch('/api/protected-content', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};
```

## Key Components

### Frontend Components
- `/login` - Login page component
- `/signup` - Registration page component
- `AuthContext` - Authentication state management
- `ProtectedRoute` - Wrapper for authenticated-only content
- `NavbarAuth` - Authentication-aware navigation

### Backend Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User authentication
- `POST /api/auth/logout` - Session termination
- `GET /api/auth/profile` - Retrieve user profile
- `PUT /api/auth/profile` - Update user profile

## Testing

### Unit Tests
```bash
# Run backend tests
python -m pytest tests/

# Run frontend tests
npm test
```

### Authentication Flow Tests
1. Verify registration with valid data creates user account
2. Verify login with valid credentials returns token
3. Verify protected routes reject unauthenticated requests
4. Verify logout invalidates session
5. Verify profile updates work for authenticated users