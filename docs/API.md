# Spirit AI API Documentation

This document specifies the technical API contracts, standard response schemas, status codes, and authorization rules for the **Spirit AI** backend.

## Base URL

```text
http://localhost:5050
```

---

## Response Formats

All API endpoints strictly follow standardized JSON output structures.

### Successful Response Format
```json
{
  "success": true,
  "message": "Human readable status message",
  "data": {}
}
```

### Error Response Format
```json
{
  "success": false,
  "message": "Error classification message",
  "errors": [
    "Detailed validation error 1",
    "Detailed validation error 2"
  ]
}
```

---

## Status Codes

| Code | Status | Description |
| :--- | :--- | :--- |
| `200` | OK | Request processed successfully. |
| `201` | Created | Resource created successfully (e.g. user registered). |
| `400` | Bad Request | Validation error, duplicate key, or invalid payload. |
| `401` | Unauthorized | Missing, invalid, or expired Bearer token / credentials. |
| `404` | Not Found | Requested endpoint or resource route does not exist. |
| `500` | Internal Error | Unhandled server or database exception. |

---

## Authentication APIs

### 1. Register User
Registers a new candidate user account. Hashes passwords using bcrypt (10 salt rounds).

- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**:
  - `Content-Type: application/json`

#### Validation Rules
- `name`: Required (non-empty string).
- `email`: Required, valid format (`user@example.com`). Must be unique.
- `password`: Minimum 8 characters, containing at least:
  - 1 uppercase letter (`A-Z`)
  - 1 lowercase letter (`a-z`)
  - 1 number (`0-9`)

#### Request Body Example
```json
{
  "name": "Abhiram",
  "email": "abhiram@test.com",
  "password": "Password123"
}
```

#### Success Response (201 Created)
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "669a912b7f8c123456789abc",
      "name": "Abhiram",
      "email": "abhiram@test.com",
      "role": "student",
      "avatar": "",
      "createdAt": "2026-07-20T05:00:00.000Z",
      "updatedAt": "2026-07-20T05:00:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Error Response (400 Bad Request - Validation)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Password must contain at least one uppercase letter",
    "Password must contain at least one number"
  ]
}
```

---

### 2. Login User
Authenticates candidate credentials and issues new access/refresh tokens.

- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**:
  - `Content-Type: application/json`

#### Request Body Example
```json
{
  "email": "abhiram@test.com",
  "password": "Password123"
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "message": "User logged in successfully",
  "data": {
    "user": {
      "_id": "669a912b7f8c123456789abc",
      "name": "Abhiram",
      "email": "abhiram@test.com",
      "role": "student",
      "avatar": "",
      "createdAt": "2026-07-20T05:00:00.000Z",
      "updatedAt": "2026-07-20T05:00:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Error Response (401 Unauthorized - Incorrect Password)
```json
{
  "success": false,
  "message": "Authentication failed",
  "errors": [
    "Invalid email or password"
  ]
}
```

---

### 3. Get User Profile
Retrieves the authenticated user's account details.

- **URL**: `/api/auth/profile`
- **Method**: `GET`
- **Auth Required**: Yes (`Bearer <accessToken>`)
- **Headers**:
  - `Authorization: Bearer <accessToken>`

#### Success Response (200 OK)
```json
{
  "success": true,
  "message": "User profile fetched successfully",
  "data": {
    "user": {
      "_id": "669a912b7f8c123456789abc",
      "name": "Abhiram",
      "email": "abhiram@test.com",
      "role": "student",
      "avatar": "",
      "createdAt": "2026-07-20T05:00:00.000Z",
      "updatedAt": "2026-07-20T05:00:00.000Z"
    }
  }
}
```

#### Error Response (401 Unauthorized - Missing Token)
```json
{
  "success": false,
  "message": "Unauthorized: Access token is missing.",
  "errors": [
    "Unauthorized: Access token is missing."
  ]
}
```

---

### 4. Refresh Tokens
Exchanges a valid 7-day Refresh Token for a new pair of Access and Refresh tokens.

- **URL**: `/api/auth/refresh`
- **Method**: `POST`
- **Auth Required**: No
- **Headers**:
  - `Content-Type: application/json`

#### Request Body Example
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "message": "Tokens refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 5. Logout User
Logs out the user session.

- **URL**: `/api/auth/logout`
- **Method**: `POST`
- **Auth Required**: No

#### Success Response (200 OK)
```json
{
  "success": true,
  "message": "Logged out successfully",
  "data": {}
}
```

---

### 6. Health Check Status
Returns operational status of the server backend.

- **URL**: `/api/health`
- **Method**: `GET`
- **Auth Required**: No

#### Success Response (200 OK)
```json
{
  "status": "OK",
  "message": "Spirit AI backend is running"
}
```
