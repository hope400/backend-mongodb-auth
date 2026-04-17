# Backend MongoDB Authentication Project

A RESTful API with JWT authentication, task management, and real-time WebSocket support built with Node.js, Express, and MongoDB.

## Features

- User registration and login with JWT tokens
- Password hashing with bcryptjs
- Protected routes with middleware
- Full CRUD task management API
- Real-time task updates via WebSocket
- Input validation with express-validator

## Tech Stack

- **Node.js** + **Express** — server framework
- **MongoDB** + **Mongoose** — database
- **JWT** — authentication tokens
- **bcryptjs** — password hashing
- **ws** — WebSocket support
- **express-validator** — input validation

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/backend-mongodb-auth.git
cd backend-mongodb-auth
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Create a `.env` file in the root:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/backend-mongodb-auth
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
```

### 4. Run the server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

## API Endpoints

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login & get token | Public |
| GET | `/api/auth/me` | Get current user | Private |

### Tasks
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/tasks` | Get all my tasks | Private |
| POST | `/api/tasks` | Create a task | Private |
| GET | `/api/tasks/:id` | Get one task | Private |
| PUT | `/api/tasks/:id` | Update a task | Private |
| DELETE | `/api/tasks/:id` | Delete a task | Private |

> **Private routes** require a `Authorization: Bearer <token>` header.

## WebSocket

Connect to `ws://localhost:5000` to receive real-time events:
- `task_created` — fires when a new task is created
- `task_updated` — fires when a task is updated
- `task_deleted` — fires when a task is deleted
