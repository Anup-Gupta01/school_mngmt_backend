
# Important (Demo Login Credentials)
To explore the application and understand how it works, use the following admin credentials:

## Username: admin

## Password: admin123
# School Management System - Backend API

This is the backend service for the School Management System. It provides a RESTful API built with Node.js, Express, and MongoDB, secured using JSON Web Tokens (JWT).

## 🚀 Technologies Used

- **Node.js** & **Express.js** - Server and API framework
- **MongoDB** & **Mongoose** - Database and Object Data Modeling (ODM)
- **JSON Web Tokens (JWT)** - Authentication and authorization
- **Bcryptjs** - Password hashing
- **Cors** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variable management

## 📁 Project Structure

```text
backend/
├── config/
│   └── db.js              # MongoDB connection setup
├── controllers/
│   ├── authController.js  # Handle login and authentication
│   ├── studentController.js# Manage student records
│   └── taskController.js  # Manage task assignments
├── middleware/
│   └── auth.js            # JWT verification middleware
├── models/
│   ├── Admin.js           # Admin user schema
│   ├── Student.js         # Student details schema
│   └── Task.js            # Task assignment schema
├── routes/
│   ├── authRoutes.js      # Authentication endpoints
│   ├── studentRoutes.js   # Student management endpoints
│   └── taskRoutes.js      # Task management endpoints
├── .env                   # Environment variables (not tracked)
├── server.js              # Main application entry point
└── vercel.json            # Vercel deployment configuration
```

## 🛠️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

### 1. Clone the repository and navigate to the backend folder
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root of the `backend` directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/school_mngt
JWT_SECRET=your_super_secret_jwt_key
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:5173
```
*Note: A default admin account will automatically be seeded into the database upon the first successful run using the `ADMIN_USERNAME` and `ADMIN_PASSWORD` provided.*

### 4. Start the Server
Run the development server using nodemon (if installed) or node:
```bash
npm start
```
The server will typically start on `http://localhost:5000`.

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/login` | Authenticate admin and get JWT | No |

### Students
*All `/api/students` routes require a valid JWT via the `Authorization: Bearer <token>` header.*

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/students` | Get all students |
| `POST` | `/api/students` | Add a new student |
| `PUT`  | `/api/students/:id` | Update an existing student |
| `DELETE`|`/api/students/:id` | Remove a student |

### Tasks
*All `/api/tasks` routes require a valid JWT via the `Authorization: Bearer <token>` header.*

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/tasks` | Get all tasks (with populated student data) |
| `POST` | `/api/tasks` | Assign a new task |
| `PUT`  | `/api/tasks/:id` | Update a task (e.g., status) |
| `DELETE`|`/api/tasks/:id` | Delete a task |

## 🌐 Deployment
This backend is configured for deployment on Vercel. 
The included `vercel.json` handles routing for serverless functions. Simply link the `backend` folder to a Vercel project and set the environment variables in the Vercel dashboard.
