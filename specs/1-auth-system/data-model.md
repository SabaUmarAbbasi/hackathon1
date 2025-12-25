# Data Model: Authentication System

## User Account Entity

**Schema**
- id: string (UUID) - unique identifier
- email: string - user's email address (unique, validated)
- password_hash: string - securely hashed password using bcrypt or similar
- created_at: timestamp - account creation time
- updated_at: timestamp - last update time
- is_active: boolean - account status (default: true)

**Validation Rules**
- Email must be properly formatted (RFC 5322)
- Email must be unique across all accounts
- Password must meet security requirements (min 8 chars, complexity)
- Created/updated timestamps are automatically managed

**Relationships**
- One-to-one with User Profile (user_id foreign key)

## User Profile Entity

**Schema**
- id: string (UUID) - unique identifier
- user_id: string (foreign key to User Account) - unique, indexed
- software_experience: string - user's software experience level (enum: beginner, intermediate, advanced)
- hardware_experience: string - user's hardware/robotics experience level (enum: beginner, intermediate, advanced)
- created_at: timestamp - profile creation time
- updated_at: timestamp - last profile update time

**Validation Rules**
- user_id must reference an existing User Account
- Experience levels must be from the defined enum values
- Created/updated timestamps are automatically managed

**Relationships**
- Belongs to one User Account (user_id foreign key)

## Session Entity (if server-side sessions are implemented)

**Schema**
- id: string (UUID) - unique identifier
- user_id: string (foreign key to User Account) - indexed
- token_hash: string - hashed session token
- expires_at: timestamp - session expiration time
- created_at: timestamp - session creation time
- is_active: boolean - session status (default: true)

**Validation Rules**
- user_id must reference an existing User Account
- expires_at must be in the future
- Created/updated timestamps are automatically managed

**Relationships**
- Belongs to one User Account (user_id foreign key)