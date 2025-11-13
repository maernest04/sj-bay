# SJ Bay - AI Agent Instructions

## Project Overview

SJ Bay is a full-stack e-commerce application with a React frontend and Express.js backend, using Firebase for authentication and data storage.

## Architecture

### Frontend (`/frontend`)

- React-based SPA with Create React App
- Key patterns:
  - Context-based state management (`/contexts`)
  - Custom hooks for data fetching (`/hooks`)
  - Component organization: common, auth, products, user
  - Firebase integration for auth and storage
- Example: Authentication flow in `AuthContext.js` using Firebase

### Backend (`/backend`)

- Express.js REST API
- Firebase Admin SDK for server-side operations
- Route organization by feature (listings, users, cart, etc.)
- Multer middleware for file uploads

## Development Workflow

### Frontend Development

```bash
cd frontend
npm install
npm start  # Runs on http://localhost:3000
```

### Backend Development

```bash
cd backend
npm install
npm run dev  # Runs on default port with nodemon
```

## Key Integration Points

1. Firebase Configuration
   - Frontend: `frontend/src/firebase/config.js`
   - Backend: `backend/src/config/firebase.js`
2. API Integration: `frontend/src/services/api.js`
3. Authentication Flow: `frontend/src/contexts/AuthContext.js` ↔ `backend/src/routes/users.js`

## Project Conventions

1. Component Structure:
   - Separate routes for each feature (backend)
   - Component-specific CSS in `frontend/src/styles/components`
   - Page components in `frontend/src/pages`
2. State Management:
   - Global state via Context API
   - Custom hooks for data fetching and state logic
3. Authentication:
   - Email verification required
   - Firebase Auth for user management

## Common Tasks

- Adding new API endpoints: Create route in `backend/src/routes`
- New frontend features: Add component → Update context if needed → Add route
- File uploads: Use upload route with Multer middleware

## Directory Guide

- `frontend/src/components/`: Reusable UI components
- `frontend/src/contexts/`: Global state management
- `frontend/src/hooks/`: Custom React hooks
- `frontend/src/services/`: API and external service integration
- `backend/src/routes/`: API endpoints by feature
- `backend/src/config/`: Server configuration
