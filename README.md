# Job Application Tracker

A full-stack MERN app to track job applications (company, role, status, notes) with JWT auth. Built as the Week 5 "Testing Across the Stack" task — includes a complete automated test suite across frontend, backend, and end-to-end.

## Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt
- **Frontend:** React (Vite), React Router, Axios
- **Tests:** Jest + Supertest (backend), Vitest + React Testing Library (frontend), Cypress (E2E)

## Project structure

```
job-tracker/
  backend/    Express API (auth + applications CRUD)
  frontend/   React app
  e2e/        Cypress end-to-end tests
```

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run dev             # runs on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev             # runs on http://localhost:5173
```

## API endpoints

| Method | Endpoint                  | Auth | Description              |
|--------|----------------------------|------|---------------------------|
| POST   | /api/auth/register         | No   | Create an account         |
| POST   | /api/auth/login            | No   | Log in, returns JWT       |
| GET    | /api/applications          | Yes  | List your applications    |
| GET    | /api/applications/:id      | Yes  | Get one application       |
| POST   | /api/applications          | Yes  | Create an application     |
| PUT    | /api/applications/:id      | Yes  | Update an application     |
| DELETE | /api/applications/:id      | Yes  | Delete an application     |

---

## Testing

### 1. Backend tests (Jest + Supertest)

```bash
cd backend
npm test
```

- 14 tests across `tests/auth.test.js` and `tests/applications.test.js`.
- Covers register/login happy paths + failure cases (duplicate email, wrong password, missing fields, unknown user), and full applications CRUD including 401 (no token), 404 (not found), and cross-user access protection.
- Uses `mongodb-memory-server` — spins up a temporary in-memory MongoDB automatically, so it never touches your real database. **First run downloads the MongoDB binary (~100MB), which needs an internet connection; it's cached after that.**

### 2. Frontend tests (Vitest + React Testing Library)

```bash
cd frontend
npm test
```

- 13 tests across `LoginForm`, `ApplicationForm`, and `ApplicationList`.
- Covers rendering, empty/invalid-input validation, successful submit calling the handler with correct data, disabled/loading button state, and loading/empty/error states for the list (with the API mocked).

### 3. End-to-end test (Cypress)

```bash
cd e2e
npm install
npx cypress run       # headless
npx cypress open      # interactive
```

- Simulates a real user: register → login → add a job application → see it appear in the dashboard → logout.
- **Requires both servers running first:**
  ```bash
  # terminal 1
  cd backend && npm run dev
  # terminal 2
  cd frontend && npm run dev
  # terminal 3
  cd e2e && npx cypress run
  ```

### Run everything

```bash
cd backend && npm test
cd ../frontend && npm test
cd ../e2e && npx cypress run   # with both dev servers already running
```
