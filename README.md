# Authentication and Authorization System

A backend authentication and authorization system built using **Node.js, Express.js, and MongoDB**. This project implements secure user registration, login, password hashing, JWT-based authentication, and role-based authorization.

## 🚀 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Express.js Middleware
- bcrypt
- JSON Web Token (JWT)
- dotenv
- Postman (API Testing)

## ✨ Features

### 1. User Registration (Signup)
- Register new users with name, email, and password.
- Check whether a user already exists.
- Hash passwords using bcrypt before storing them in the database.
- Store user information in MongoDB.

### 2. User Login
- Authenticate users using email and password.
- Verify passwords using bcrypt.
- Generate JWT tokens after successful authentication.
- Set JWT tokens in HTTP-only cookies.
- Exclude passwords from API responses.

### 3. Authentication
- Verify JWT tokens using authentication middleware.
- Protect routes from unauthorized access.
- Validate user identity through JWT payload.

### 4. Authorization (Role-Based Access Control)
- Implement role-based authorization.
- Restrict access to specific routes based on user roles.
- Support different user roles:
  - Student
  - Admin
  - Visitor

## 📁 Project Structure

```text
Authentication-Authorization/
│
├── config/
├── controllers/
│   └── Auth.js
│
├── middlewares/
│   └── auth.js
│
├── models/
│   └── User.js
│
├── routes/
│   └── user.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd Authentication-Authorization
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=4000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual configuration.

**Note:** Never upload your `.env` file or expose your secret credentials on GitHub.

### 5. Start the Server

```bash
npm start
```

## 🔗 API Endpoints

The following endpoints are defined in the authentication router.

| HTTP Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/login` | Login user | Public |
| POST | `/signup` | Register user | Public |
| GET | `/test` | Test authentication middleware | Authenticated |
| GET | `/student` | Student protected route | Student |
| GET | `/admin` | Admin protected route | Admin |
| GET | `/visitor` | Visitor protected route | Visitor |

**Note:** The complete API URL depends on the route prefix configured in `server.js`.

## 🔐 Authentication Flow

1. User registers with name, email, and password.
2. Password