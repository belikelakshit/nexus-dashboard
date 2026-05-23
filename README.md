# Nexus Dashboard — Full-Stack Internship Project

A professional SaaS-style dashboard built with **Angular 17**, **Node.js + Express**, and **TypeScript**. Features JWT authentication, role-based access control, full CRUD user management, and a dark-mode UI.

---

## Tech Stack

| Layer     | Technology                                  |
|-----------|---------------------------------------------|
| Frontend  | Angular 17 (standalone), Angular Material   |
| Backend   | Node.js, Express 4, TypeScript              |
| Auth      | JWT (jsonwebtoken), bcryptjs                |
| Database  | Local JSON files (no setup needed)          |
| Styling   | SCSS, CSS custom properties                 |

---

## Project Structure

```
nexus-app/
├── backend/
│   ├── data/
│   │   ├── users.json          # User store (flat file DB)
│   │   └── records.json        # Records store
│   ├── src/
│   │   ├── controllers/        # Route handlers
│   │   │   ├── auth.controller.ts
│   │   │   ├── records.controller.ts
│   │   │   └── users.controller.ts
│   │   ├── services/           # Business logic
│   │   │   ├── auth.service.ts
│   │   │   ├── records.service.ts
│   │   │   └── users.service.ts
│   │   ├── middleware/
│   │   │   └── auth.middleware.ts   # JWT + roleGuard
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── records.routes.ts
│   │   │   └── users.routes.ts
│   │   ├── utils/
│   │   │   ├── db.ts           # JSON file I/O helper
│   │   │   └── jwt.ts          # Sign/verify helpers
│   │   ├── types/
│   │   │   └── index.ts        # Shared interfaces
│   │   └── index.ts            # Express app entrypoint
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    └── src/
        └── app/
            ├── core/
            │   ├── guards/
            │   │   └── auth.guard.ts       # authGuard, adminGuard, noAuthGuard
            │   ├── interceptors/
            │   │   └── auth.interceptor.ts # Attaches JWT to every request
            │   └── services/
            │       ├── auth.service.ts     # Login, logout, session state
            │       ├── records.service.ts
            │       ├── toast.service.ts
            │       └── users.service.ts
            ├── shared/
            │   ├── components/
            │   │   ├── sidebar/            # Navigation sidebar
            │   │   ├── toolbar/            # Top header bar
            │   │   ├── spinner/            # Loading indicator
            │   │   └── toast/              # Toast notification UI
            │   └── models/
            │       └── user.model.ts       # TypeScript interfaces
            ├── features/
            │   ├── auth/login/             # Login page
            │   ├── dashboard/              # Records table + stats
            │   └── admin/                  # User management CRUD
            ├── app.routes.ts               # Lazy-loaded routes
            └── app.config.ts               # DI providers
```

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Clone / Extract the project

```bash
cd nexus-app
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at: **http://localhost:3000**

### 3. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:4200**

---

## Demo Accounts

| Role         | Username | Password  |
|--------------|----------|-----------|
| Admin        | admin    | admin123  |
| General User | user     | user123   |

---

## API Endpoints

| Method | Endpoint             | Auth     | Role   | Description           |
|--------|----------------------|----------|--------|-----------------------|
| POST   | /api/auth/login      | Public   | Any    | Login, returns JWT    |
| GET    | /api/auth/me         | Required | Any    | Current user info     |
| GET    | /api/records         | Required | Any    | List all records      |
| GET    | /api/users           | Required | Admin  | List all users        |
| POST   | /api/users           | Required | Admin  | Create user           |
| PUT    | /api/users/:id       | Required | Admin  | Update user           |
| DELETE | /api/users/:id       | Required | Admin  | Delete user           |
| GET    | /api/health          | Public   | Any    | Health check          |

---

## Key Features

### Authentication
- Reactive login form with Validators
- JWT stored in localStorage with auto-restore
- HTTP interceptor auto-attaches Bearer token
- 401/403 handled globally with toast + redirect
- Route guards: `authGuard`, `adminGuard`, `noAuthGuard`

### Dashboard
- Live stats cards (total, active, pending, suspended)
- Angular Material table with RxJS Observables
- Simulated API latency using `setTimeout` in backend
- Loading spinner during fetch

### Admin Panel (Admin only)
- Full CRUD: Create, Read, Update, Delete users
- Inline form panel (add/edit in-page, no dialog)
- Confirmation prompt before delete
- Prevents deleting or demoting primary admin

### Architecture
- Angular standalone components throughout
- Lazy-loaded route chunks per feature
- Signal-based reactive state (`signal()`, `computed()`)
- MVC structure in backend (controller → service → data)
- Shared models between frontend and backend

---

## Environment Variables (backend/.env)

```
PORT=3000
JWT_SECRET=nexus_super_secret_jwt_key_2024_internship
JWT_EXPIRES_IN=24h
NODE_ENV=development
```

---

## Scripts

### Backend
| Command       | Description                    |
|---------------|--------------------------------|
| `npm run dev` | Start dev server (ts-node-dev) |
| `npm run build` | Compile TypeScript to dist/  |
| `npm start`   | Run compiled JS                |

### Frontend
| Command         | Description                  |
|-----------------|------------------------------|
| `npm start`     | Start dev server (port 4200) |
| `npm run build` | Production build             |
| `ng generate`   | Generate components/services |

---

*Built as an internship assignment project demonstrating full-stack TypeScript, Angular 17, and REST API design.*
