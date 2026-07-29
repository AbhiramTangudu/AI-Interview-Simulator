# Spirit AI – AI Interview Simulator

**Spirit AI** is a production-ready MEAN stack SaaS web application designed to help job candidates practice HR, Technical, and Company-specific interviews with real-time AI-powered speech, code evaluation, and performance analytics.

---

## Architecture

The project is structured as a modular Monorepo:

```text
spirit_ai/
├── client/                 # Angular 20 Standalone Frontend (Tailwind CSS v4)
├── server/                 # Express.js 5 Node Backend
│   ├── config/             # Database connection wrappers
│   ├── controllers/        # Route controllers (Auth, Health)
│   ├── middleware/         # Auth protection & global error handler
│   ├── models/             # Mongoose Schemas (User)
│   ├── routes/             # Express Routers
│   ├── utils/              # JWT & AppError utilities
│   └── .env                # Backend environment configuration
├── docs/                   # Developer Documentation & Postman Collection
│   ├── API.md              # Technical API contracts
│   └── Spirit_AI_Auth.postman_collection.json # Postman Collection v2.1
├── package.json            # Monorepo root script definitions
└── README.md
```

---

## Prerequisites

- **Node.js**: `v18.x` or later (`v25.x` compatible)
- **npm**: `v9.x` or later
- **Database**: MongoDB Atlas Cloud account (or local MongoDB Community instance)

---

## Environment Configuration

Create a `.env` file inside the `server/` directory:

```env
PORT=5050
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/spirit_ai?retryWrites=true&w=majority
JWT_SECRET=super_secret_access_key_123456789_spirit_ai
JWT_REFRESH_SECRET=super_secret_refresh_key_987654321_spirit_ai
CLIENT_URL=http://localhost:4200
```

---

## MongoDB Atlas Setup Guide

1. Sign up / log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create an **M0 Free Tier** database cluster.
3. Under **Security -> Database Access**, create a user (e.g. `spirit_admin`) with **Read and Write** privileges.
4. Under **Security -> Network Access**, click **Add IP Address** and select **Allow Access From Anywhere** (`0.0.0.0/0`) for development.
5. Under **Database**, click **Connect** -> **Drivers**, copy your connection string URI, replace `<password>` with your database password, and save it as `MONGODB_URI` in `server/.env`.

---

## Quick Start

### 1. Install Dependencies
Run `npm install` at the project root to install the monorepo runner tools:

```bash
npm install
```

### 2. Run both Client & Server concurrently
Run `npm run dev` from the root project directory:

```bash
npm run dev
```

This single command boots both services simultaneously:
- **Angular Frontend**: `http://localhost:4200`
- **Express Backend**: `http://localhost:5050`

---

## Authentication APIs

| Endpoint | Method | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET` | No | System health check status |
| `/api/auth/register` | `POST` | No | Register new user account |
| `/api/auth/login` | `POST` | No | Authenticate user & issue tokens |
| `/api/auth/profile` | `GET` | Yes (`Bearer Token`) | Fetch authenticated user profile |
| `/api/auth/refresh` | `POST` | No | Exchange refresh token for new access token |
| `/api/auth/logout` | `POST` | No | Logout session |

For complete payload schemas, validation rules, and status code specifications, refer to [docs/API.md](file:///Users/tanguduabhiram/Desktop/spirit_ai/docs/API.md).

---

## Postman Collection

Import the Postman Collection v2.1 file located at:
`docs/Spirit_AI_Auth.postman_collection.json`

It includes pre-configured environment scripts that automatically capture and persist `accessToken` and `refreshToken` variables upon successful login or registration.
