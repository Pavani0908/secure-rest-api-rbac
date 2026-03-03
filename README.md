## Internship Task – Backend Project

Simple **task dashboard** with a **Node.js/Express REST API** (JWT auth + role-based access) and a **React (Vite) frontend**.

---

## Tech Stack

- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, express-validator
- **Frontend**: React, Vite, React Router, Axios

---

## 1. Setup

### Prerequisites

- **Node.js** (LTS)
- **MongoDB** (either):
  - Local MongoDB server, **or**
  - MongoDB Atlas (cloud)

### Environment variables (backend)

File: `backend/.env`

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=supersecretjwtkeychangeit
JWT_EXPIRES_IN=1h
```

For Atlas, see `MONGODB_SETUP.md` or follow:

- Example value:

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/internship_assignment?retryWrites=true&w=majority
```

For local MongoDB:

```env
MONGODB_URI=mongodb://localhost:27017/internship_assignment
```

---

## 2. Running the Project

### 2.1 Start the backend (API)

```bash
cd backend
npm install        # first time only
npm run dev        # starts on http://localhost:5000
```

Health check:

- Open `http://localhost:5000/health` → should return:

```json
{"status":"ok"}
```

### 2.2 Start the frontend (React/Vite)

In another terminal:

```bash
cd frontend
npm install        # first time only
npm run dev
```

Vite will show something like:

```text
Local:   http://localhost:3000/
```

Open the app at **`http://localhost:3000`** in your browser.  
Do **not** open `frontend/index.html` directly from the file system.

---

## 3. API Overview

Base URL: `http://localhost:5000/api/v1`

### Auth

- **POST** `/auth/register`
  - Body: `{ "name", "email", "password" }`
  - Response: JWT token + user info

- **POST** `/auth/login`
  - Body: `{ "email", "password" }`
  - Response: JWT token + user info

### Tasks (protected – requires `Authorization: Bearer <token>`)

- **GET** `/tasks` – list tasks (user sees own tasks, admin sees all)
- **POST** `/tasks` – create task
- **PATCH** `/tasks/:id` – update task
- **DELETE** `/tasks/:id` – delete task

---

## 4. Frontend Usage

1. Open `http://localhost:3000`
2. **Register** a new user (name, email, password ≥ 6 chars)
3. **Login** with that user
4. Use the **Dashboard** to create, update, and delete tasks

---

## 5. Common Issues

- **Blank white page**
  - Cause: Opening `index.html` directly.
  - Fix: Run `npm run dev` in `frontend` and open `http://localhost:3000`.

- **“Connection failed” / “Database not connected” on register/login**
  - Backend is running, but MongoDB is not reachable.
  - Fix: start local MongoDB **or** configure Atlas `MONGODB_URI` in `backend/.env` and restart backend.

## Internship Assignment: Task Management Backend + Frontend

This project is a **Backend Developer Internship Assignment** with a simple task management domain:

- **Backend**: Node.js + Express + MongoDB + JWT + Swagger
- **Frontend**: React + Vite + Axios + React Router

It demonstrates:

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Role-based access control (`user`, `admin`)
- CRUD APIs for tasks
- Validation and centralized error handling
- API versioning under `/api/v1`
- MongoDB schema design via Mongoose
- Swagger API documentation
- React frontend with protected dashboard and task CRUD

---

## Folder Structure

At the root (`Backend-project`):

- `backend/` – Express REST API
  - `package.json`
  - `.env.example`
  - `src/`
    - `app.js` – Express app + middleware + versioned routes + Swagger
    - `server.js` – DB connection + server bootstrap
    - `models/`
      - `User.js` – User schema (name, email, password hash, role)
      - `Task.js` – Task schema (title, description, status, owner, timestamps)
    - `controllers/`
      - `authController.js` – register + login
      - `taskController.js` – task CRUD with ownership/role checks
    - `middleware/`
      - `auth.js` – JWT auth + role-based access helper
      - `errorHandler.js` – 404 + error handler
      - `validateRequest.js` – wraps `express-validator` result
    - `routes/`
      - `index.js` – mounts `/auth` and `/tasks` under `/api/v1`
      - `authRoutes.js` – `/auth/register`, `/auth/login`
      - `taskRoutes.js` – `/tasks` CRUD (protected)
    - `docs/`
      - `swagger.js` – OpenAPI 3 spec passed to Swagger UI

- `frontend/` – React SPA
  - `package.json`
  - `.env.example`
  - `vite.config.js`
  - `index.html`
  - `src/`
    - `main.jsx` – React entry + router + `AuthProvider`
    - `App.jsx` – route definitions
    - `styles.css` – simple, clean UI
    - `context/`
      - `AuthContext.jsx` – auth state, token persistence, login/logout
    - `api/`
      - `axiosClient.js` – base URL + JWT header from localStorage
      - `authApi.js` – `register`, `login`
      - `taskApi.js` – `getTasks`, `createTask`, `updateTask`, `deleteTask`
    - `components/`
      - `ProtectedRoute.jsx` – guards `/dashboard`
      - `Navbar.jsx` – nav links, current user, logout
      - `Alert.jsx` – success/error banners
      - `TaskForm.jsx` – create task form
      - `TaskList.jsx` – list with status cycle + delete
    - `pages/`
      - `Register.jsx`
      - `Login.jsx`
      - `Dashboard.jsx`

---

## Backend Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Configure environment

Create `.env` in `backend/` based on `.env.example`:

```bash
cd backend
cp .env.example .env
```

Edit `.env` as needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/internship_assignment
JWT_SECRET=supersecretjwtkeychangeit
JWT_EXPIRES_IN=1h
```

Make sure MongoDB is running locally or update `MONGODB_URI` to your cluster.

### 3. Run backend

```bash
cd backend
npm run dev   # nodemon (recommended for development)
# or
npm start
```

API base URL (versioned): `http://localhost:5000/api/v1`

- Health check: `GET http://localhost:5000/health`
- Swagger docs: `http://localhost:5000/api-docs`

---

## Frontend Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Configure environment

Create `.env` in `frontend/` based on `.env.example`:

```bash
cd frontend
cp .env.example .env
```

By default:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

### 3. Run frontend

```bash
cd frontend
npm run dev
```

Open the printed URL (usually `http://localhost:3000`) in your browser.

---

## API Overview

All APIs are versioned under `/api/v1`.

- **Auth**
  - **POST** `/api/v1/auth/register`
    - Body: `{ "name", "email", "password" }`
    - Creates user with **hashed password** using `bcryptjs`.
  - **POST** `/api/v1/auth/login`
    - Body: `{ "email", "password" }`
    - Returns `{ user, token }` where `token` is a **JWT** signed with `JWT_SECRET`.

- **Tasks** (protected; requires `Authorization: Bearer <token>`)
  - **GET** `/api/v1/tasks`
    - `user` role: returns only their own tasks.
    - `admin` role: returns all tasks.
  - **POST** `/api/v1/tasks`
    - Body: `{ "title", "description?" }`
  - **GET** `/api/v1/tasks/:id`
  - **PATCH** `/api/v1/tasks/:id`
    - Allows updating `title`, `description`, `status`, `dueDate`.
  - **DELETE** `/api/v1/tasks/:id`

Authorization logic:

- JWT is validated in `middleware/auth.js`.
- `req.user = { id, role }` is attached from the token payload.
- Task controllers enforce **ownership**:
  - `user` can only see/modify/delete their own tasks.
  - `admin` can act on any task.

Validation and error handling:

- `express-validator` ensures required fields and formats.
- `validateRequest` converts validation errors into clean 400 responses.
- `errorHandler` catches thrown errors and returns JSON with appropriate status.
- `notFoundHandler` returns JSON 404 for unknown routes.

Swagger:

- `src/docs/swagger.js` holds the OpenAPI spec.
- Mounted at `/api-docs` via `swagger-ui-express`.

---

## Frontend Behavior

- **Register page**
  - Simple form posts to `/auth/register`.
  - Shows **success** or **error** messages using `Alert`.

- **Login page**
  - Posts to `/auth/login`.
  - On success:
    - Saves `user` and `token` into `AuthContext` and `localStorage`.
    - Redirects to `/dashboard`.
  - On failure:
    - Displays error from backend or generic message.

- **Protected dashboard**
  - `ProtectedRoute` checks for a valid token; redirects to `/login` if missing.
  - On mount, dashboard:
    - Loads tasks via `GET /tasks`.
    - Shows loading and error states.
  - `TaskForm` lets you create new tasks.
  - `TaskList` displays tasks with:
    - Button to cycle status (`pending → in-progress → done → pending`).
    - Delete button to remove a task.
  - All operations display **success** or **error** messages.

Axios client:

- `axiosClient` reads `VITE_API_BASE_URL`.
- Automatically attaches `Authorization: Bearer <token>` if token exists in `localStorage`.

---

## Sample .env Files

### Backend (`backend/.env.example`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/internship_assignment
JWT_SECRET=supersecretjwtkeychangeit
JWT_EXPIRES_IN=1h
```

### Frontend (`frontend/.env.example`)

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

---

## Scalability Notes

- **API versioning**
  - All routes are mounted under `/api/v1` in `app.js`.
  - Future versions (`/api/v2`, `/api/v3`, …) can coexist by adding new route modules without breaking existing clients.

- **Layered architecture**
  - Clear separation of concern:
    - **Routing** (`routes/*`) – URL to controller mapping.
    - **Controllers** (`controllers/*`) – request/response orchestration.
    - **Models** (`models/*`) – persistence and schema definitions.
    - **Middleware** (`middleware/*`) – cross-cutting concerns (auth, validation, errors).
  - This makes it easy to:
    - Swap MongoDB for another DB.
    - Add services (email, queues) behind the controllers.

- **Stateless JWT auth**
  - Backend does not store session state; each request self-contains auth info in a JWT.
  - This allows **horizontal scaling**:
    - Multiple API instances behind a load balancer.
    - No sticky sessions required.

- **Database design**
  - `User` and `Task` collections are normalized via `owner` reference.
  - Common filters (`owner`, `createdAt`) can be indexed to handle large task volumes.

- **Extensibility**
  - Role-based access can easily grow:
    - Add roles or permissions.
    - Implement `authorizeRoles('admin', 'manager')` on specific routes.
  - Task model can be extended with labels, priority, comments, etc. without changing the basic API shape.

Use this as a solid starting point or as an assignment your interns can extend (e.g., add pagination, filtering, refresh tokens, unit tests, or CI/CD). 

