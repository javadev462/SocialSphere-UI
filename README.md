# SocialSphere UI

A social media web application inspired by platforms like Instagram, built using React and modern frontend technologies.

## Project Overview

SocialSphere UI is the frontend application of the SocialSphere project. It communicates with the Spring Boot backend through REST APIs and uses JWT-based authentication to secure user operations.

## Tech Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Language:** JavaScript
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Authentication:** JWT
- **Styling:** CSS
- **Code Quality:** ESLint
- **Version Control:** Git & GitHub

## Features

### Authentication Module
- User Registration
- User Login
- JWT-based authentication
- Automatic JWT attachment to API requests

### User Module
- User Profile page – In Progress
- Fetch authenticated user profile
- Display user information

### Planned Features
- Home Feed
- Create Posts
- Like and Comment
- Follow and Unfollow Users
- Real-time Notifications

## Project Structure

```text
src/
├── components/          # Reusable UI components
├── pages/               # Application pages
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Profile.jsx
├── service/
│   └── api.js            # Shared Axios configuration
├── context/              # Authentication and user state
├── assets/               # Images and icons
├── App.jsx               # Application routing
├── App.css               # Application styles
├── main.jsx              # Application entry point
└── index.css             # Global styles
```

## Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- SocialSphere Spring Boot backend

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/javadev462/SocialSphere-UI.git
```

**2. Navigate to the project directory**

```bash
cd SocialSphere-UI
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in browser**

```text
http://localhost:5173
```

## Backend Integration

The frontend communicates with the Spring Boot backend using Axios.

**Backend Base URL**

```text
http://localhost:8080
```

**Authentication APIs**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Authenticate user |

**User API**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/users/profile` | Fetch authenticated user profile |

### JWT Authentication Flow

1. User submits login credentials.
2. React sends the request through Axios.
3. Spring Boot validates the credentials.
4. Backend generates and returns a JWT.
5. Frontend stores the access token.
6. Axios interceptor attaches the JWT to subsequent API requests.
7. Spring Security validates the token before allowing access to protected endpoints.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview production build |

## Git Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Production-ready code |
| `dev` | Development integration |
| `feature/auth-ui` | Authentication UI |
| `feature/user-ui` | User Profile UI |

Feature branches are merged into `dev` through Pull Requests. Tested and stable changes are promoted from `dev` to `main`.

## Security Notes

- JWT secrets must never be stored in frontend source code.
- Authentication tokens are attached through the Axios request interceptor.
- Backend APIs validate JWT tokens using Spring Security.
- Environment-specific configuration should be managed separately.
- Never commit passwords, tokens, or sensitive configuration to GitHub.

## Project Status

**Currently Implemented**
- React application setup
- Login and Registration pages
- Axios API integration
- JWT-based authentication flow

**Currently In Progress**
- User Profile page implementation

## Developer

**Ronak Rathore**

Java Full Stack Developer

**Repository:** [SocialSphere UI](https://github.com/javadev462/SocialSphere-UI)
