# CyberShield LMS — Developer Documentation

## 1. Project Overview

This repository contains two main applications:

- `cybershield/` — Frontend application built with Next.js and React.
- `cybershield-backend/` — Backend API built with Node.js, Express, and Sequelize.

The project is designed as a modern web application with a server-side rendered/reactive frontend and a REST API backend.

---

## 2. Frontend

### 2.1 Tech stack

- Next.js `16.1.6`
- React `19.2.3`
- TypeScript
- Tailwind CSS
- ESLint

### 2.2 Directory structure

- `cybershield/src/app/` — Next.js App Router pages and layouts.
- `cybershield/src/components/` — shared UI components.
- `cybershield/src/utils/api.ts` — API helper logic.
- `cybershield/public/` — static assets and generated CSS.

### 2.3 Run locally

From `cybershield/`:

```bash
npm install
npm run dev
```

Then open:

- `http://localhost:3000`

### 2.4 Build / production

```bash
npm run build
npm run start
```

---

## 3. Backend

### 3.1 Tech stack

- Node.js
- Express
- Sequelize ORM
- PostgreSQL support + SQLite fallback
- JWT authentication with `jsonwebtoken`
- Password hashing with `bcryptjs`
- Security middleware: `helmet`, `cors`, `express-rate-limit`
- Logging via `morgan` and internal logger

### 3.2 Entrypoint

The backend is launched from:

- `cybershield-backend/src/app.js`

The `package.json` scripts confirm the runtime entry point:

- `npm run start` ➜ `node src/app.js`
- `npm run dev` ➜ `nodemon src/app.js`

> There is also a TypeScript file `cybershield-backend/src/index.ts`, but the active backend startup configuration uses `src/app.js`.

### 3.3 Run locally

From `cybershield-backend/`:

```bash
npm install
npm run dev
```

Default backend URL:

- `http://localhost:5000`

### 3.4 API structure

Route groups in `src/app.js` include:

- `/api/auth` — authentication routes
- `/api/admin` — admin features and tenant management
- `/api/ciso` — CISO module
- `/api/tenant` — tenant admin module
- `/api/content/studio` — content studio

The API uses:

- `src/routes/*.js` for Express routers
- `src/controllers/*.js` for request handlers
- `src/middleware/*.js` for auth, validation, and request handling

---

## 4. Authentication

### 4.1 Mechanism

The backend uses JWT-based authentication:

- `jsonwebtoken` creates access and refresh tokens.
- `bcryptjs` hashes and verifies passwords.
- `Authorization: Bearer <token>` is required for protected routes.

### 4.2 Key files

- `cybershield-backend/src/controllers/authController.js`
  - Login, register, refresh, logout, me
  - Generates JWT tokens
- `cybershield-backend/src/routes/auth.js`
  - Defines auth endpoints and validation rules
- `cybershield-backend/src/middleware/auth.js`
  - Verifies JWTs
  - Attaches `req.user`
  - Supports `Authorization` header or `?token=` query parameter
- `cybershield-backend/src/middleware/validator.js`
  - Validates request bodies for auth routes

### 4.3 Token details

- Access token secret: `process.env.JWT_SECRET || 'cybershield_dev_secret'`
- Refresh token secret: `process.env.JWT_REFRESH_SECRET || 'cybershield_refresh_dev'`
- Access token default expiry: `24h`
- Refresh token default expiry: `7d`

### 4.4 Demo credentials

The current implementation uses an in-memory mock user store for development. These accounts are available for demonstration:

- Super Admin
  - Email: `admin@cybershield.io`
  - Password: `Admin@1234`
- CISO User
  - Email: `ciso@acmecorp.com`
  - Password: `Ciso@1234`
- Tenant Admin
  - Email: `admin@acmecorp.com`
  - Password: `Tenant@1234`
- Content Creator
  - Email: `creator@acmecorp.com`
  - Password: `Creator@1234`
- Manager
  - Email: `manager@acmecorp.com`
  - Password: `Manager@1234`
- Employee
  - Email: `employee@acmecorp.com`
  - Password: `Employee@1234`
- NGO Lead
  - Email: `admin@hopeinbox.org`
  - Password: `Ngo@1234`

> These credentials are stored in `cybershield-backend/src/middleware/auth.js`.

### 4.5 Authorization

The auth middleware also supports role-based access control via `authorizeRoles(...)`, so route protection can require specific roles.

---

## 5. Database and persistence

### 5.1 Database configuration

The backend database layer is configured in:

- `cybershield-backend/src/config/database.js`

It supports two modes:

- Postgres when `DB_HOST` is provided
- Local SQLite fallback when no Postgres host is configured or on connection failure

### 5.2 Default connection values

- `DB_NAME` = `cybershield_db`
- `DB_USER` = `postgres`
- `DB_PASSWORD` = `password`
- `DB_HOST` = `localhost`
- `DB_PORT` = `5432`

### 5.3 SQLite

If Postgres is not available, the backend automatically uses a local file:

- `./database.sqlite`

This behavior is intended for developer/local environments.

---

## 6. Environment variables

The backend supports these environment variables:

- `PORT` — backend server port (default `5000`)
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `FRONTEND_URL` — allowed origin for CORS (default `http://localhost:3000`)

For local development, you can create a `.env` file in `cybershield-backend/`.

Example:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cybershield_db
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=super_secret_key
JWT_REFRESH_SECRET=super_refresh_secret
FRONTEND_URL=http://localhost:3000
```

---

## 7. Security and middleware

### Security middleware in the backend

- `helmet` for HTTP security headers
- `cors` for cross-origin access
- `express-rate-limit` for rate limiting
- `morgan` for request logging

### CORS policy

The backend allows requests from:

- `http://localhost:3000`

This is configured in `src/app.js` and supports credentials.

---

## 8. Client-facing architecture summary

### What the client can expect

- A Next.js frontend with modern React and TypeScript
- A Node.js REST API backend with role-based JWT authentication
- Demo-ready login with preconfigured users
- Local development support with a one-step startup for frontend and backend
- A database layer that can use both Postgres and developer-friendly SQLite

### Current readiness

- The current auth demo uses mock users, which is appropriate for a prototype/demo environment.
- The backend routing structure supports admin, tenant, CISO, phishing, and content management areas.
- The frontend is ready for local development and can be extended rapidly.

---

## 9. Recommended next steps

1. Add a real user persistence layer and remove the mock in-memory auth store.
2. Add a `.env.example` file for consistent local setup.
3. Add database migration scripts for production-ready Postgres deployments.
4. Harden JWT secrets and refresh token management before production.
5. Add automated tests for auth flows and protected routes.

---

## 10. Contact / support

If the client wants a deeper architecture walkthrough, we can provide:

- an API contract document for all `/api/*` endpoints
- a frontend component map and route map
- a deployment checklist for production
