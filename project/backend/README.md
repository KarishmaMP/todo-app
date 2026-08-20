# Advanced MERN To-Do List Application

A full-stack task management application built with MongoDB, Express, React, and Node.js. Features JWT authentication, full CRUD operations, server-side validation, pagination, filtering, sorting, and search — all implemented with clean MVC architecture.

## Features

- **Authentication**: Register, login, logout with JWT and bcrypt password hashing
- **Task CRUD**: Create, read, update, delete tasks (each scoped to the owner)
- **Status workflow**: Pending → In-Progress → Completed
- **Priority levels**: Low, Medium, High
- **Server-side validation**: express-validator on all inputs
- **Pagination**: Backend pagination via Mongoose skip/limit
- **Filtering**: By status and priority (combinable)
- **Sorting**: By createdAt, updatedAt, dueDate, priority, title (asc/desc)
- **Search**: Full-text search across title and description
- **Security**: Helmet, CORS, rate limiting, protected routes, ownership checks
- **Responsive UI**: Works on desktop, tablet, and mobile

## Tech Stack

**Frontend**: React, Vite, JavaScript, React Router, Axios, Tailwind CSS, lucide-react
**Backend**: Node.js, Express, JWT, bcryptjs, express-validator, helmet, cors, morgan, express-rate-limit
**Database**: MongoDB with Mongoose ODM

## Architecture

### Backend (MVC / layered)

```
backend/
├── config/db.js              # MongoDB connection
├── controllers/              # Request handlers
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   ├── authMiddleware.js     # JWT verification
│   ├── errorMiddleware.js    # Centralized error handling
│   └── validationMiddleware.js
├── models/
│   ├── User.js               # User schema + bcrypt hooks
│   └── Task.js               # Task schema + indexes
├── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
├── utils/generateToken.js
├── server.js                 # Express app entry
└── .env.example
```

### Frontend

```
frontend/
└── src/
    ├── components/           # Navbar, TaskCard, TaskForm, TaskList, FilterBar, Pagination, StatCard, Spinner, ConfirmDialog, Toast
    ├── pages/                # Login, Register, Dashboard, NotFound
    ├── services/             # api, authService, taskService (Axios)
    ├── context/AuthContext.jsx
    ├── hooks/useToast.jsx
    └── App.jsx               # Routes + protected routing
```

## API Endpoints

### Auth
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | `/api/auth/register`  | Register a new user  |
| POST   | `/api/auth/login`     | Login                |
| GET    | `/api/auth/me`        | Current user (JWT)   |

### Tasks (JWT required)
| Method | Endpoint              | Description                     |
|--------|-----------------------|---------------------------------|
| GET    | `/api/tasks`          | List (paginated, filter, sort, search) |
| GET    | `/api/tasks/stats`    | Aggregate stats                 |
| GET    | `/api/tasks/:id`      | Single task                     |
| POST   | `/api/tasks`          | Create task                     |
| PUT    | `/api/tasks/:id`      | Update task                     |
| DELETE | `/api/tasks/:id`      | Delete task                     |

**Query parameters** for `GET /api/tasks`: `page`, `limit`, `status`, `priority`, `sortBy`, `order`, `search`

## Database Models

### User
- `name` (String, required)
- `email` (String, unique, required)
- `password` (String, hashed, required)
- `createdAt`, `updatedAt` (timestamps)

### Task
- `title` (String, required)
- `description` (String)
- `status` (enum: Pending | In-Progress | Completed)
- `priority` (enum: Low | Medium | High)
- `dueDate` (Date)
- `userId` (ObjectId ref User, indexed)
- `createdAt`, `updatedAt` (timestamps)

## Setup Instructions

### Prerequisites
- Node.js >= 18
- MongoDB (local or MongoDB Atlas)

### Backend
```bash
cd backend
npm install
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
npm run dev               # starts on port 5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev               # starts on port 5173
```

## Environment Variables

### Backend (`backend/.env`)
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Frontend
`VITE_API_URL` defaults to `http://localhost:5000/api`. Override in `frontend/.env` if your backend runs elsewhere.

## Screenshots

_Add screenshots here after running the app locally._

## Future Improvements

- Task categories/tags
- Subtasks and dependencies
- Drag-and-drop reordering
- Email notifications for due dates
- Dark mode
- Role-based admin panel
- Unit and integration tests (Jest + Supertest)
