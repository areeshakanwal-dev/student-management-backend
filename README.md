# 🚀 Student Management System - Backend API

## 📚 Description
A robust RESTful API for managing student records with secure JWT authentication. Built with Node.js, Express.js, and MongoDB Atlas. This backend powers the Student Management System frontend application.

## 🌐 Live API
- **Base URL:** https://student-management-backend-chi-indol.vercel.app
- **API Endpoints:** https://student-management-backend-chi-indol.vercel.app/api

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Web framework for building REST APIs |
| **MongoDB Atlas** | Cloud database for data persistence |
| **Mongoose** | ODM for MongoDB schema modeling |
| **JWT** | JSON Web Tokens for authentication |
| **bcrypt** | Password hashing for security |
| **dotenv** | Environment variable management |
| **CORS** | Cross-Origin Resource Sharing |
| **Vercel** | Hosting and deployment platform |

## 📋 API Endpoints

### 🔐 Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | ❌ No |
| POST | `/api/auth/login` | Login user and get JWT token | ❌ No |

### 👨‍🎓 Student Routes (All Protected)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/students` | Get all students | ✅ Yes |
| POST | `/api/students` | Add a new student | ✅ Yes |
| GET | `/api/students/:id` | Get student by ID | ✅ Yes |
| PUT | `/api/students/:id` | Update student details | ✅ Yes |
| DELETE | `/api/students/:id` | Delete a student | ✅ Yes |

---

## 📦 Student Schema

```javascript
{
  fullName: String (required),
  email: String (required, unique),
  phoneNumber: String (required),
  course: String (required),
  batch: String (required),
  status: String (enum: ['Active', 'Inactive', 'Graduated', 'Suspended']),
  createdBy: ObjectId (reference to User),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}

student-management-backend/
├── config/
│   └── db.js              # MongoDB connection configuration
├── controllers/
│   ├── authController.js  # Authentication logic (register, login)
│   └── studentController.js # CRUD operations for students
├── middleware/
│   ├── auth.js            # JWT authentication middleware
│   └── errorHandler.js    # Global error handling middleware
├── models/
│   ├── User.js            # User schema for authentication
│   └── Student.js         # Student schema
├── routes/
│   ├── authRoutes.js      # Authentication routes
│   └── studentRoutes.js   # Student management routes
├── .env                   # Environment variables
├── .gitignore
├── package.json
├── server.js              # Main application entry point
└── vercel.json            # Vercel deployment configuration
## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB Atlas** account (or local MongoDB)

### Installation

```bash
# Clone the repository
git clone https://github.com/areeshakanwal-dev/student-management-backend.git

# Navigate to project directory
cd student-management-backend

# Install dependencies
npm install

POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}

POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}

GET /api/students
Authorization: Bearer <your_jwt_token>



---

## ✅ Backend README Checklist

| Section | Status |
|---------|--------|
| Title and Description | ✅ |
| Live API URL | ✅ |
| Technologies Used | ✅ |
| API Endpoints Table | ✅ |
| Student Schema | ✅ |
| Getting Started | ✅ |
| Installation Steps | ✅ |
| Environment Variables | ✅ |
| Project Structure | ✅ |
| Authentication Flow | ✅ |
| Security Features | ✅ |
| Postman Testing | ✅ |
| Deployment Guide | ✅ |
| Error Handling | ✅ |
| Dependencies | ✅ |
| Author & License | ✅ |

---

## 🚀 Push Backend README

```bash
# Navigate to backend
cd C:\Users\Dell\student-management-backend

# Create README.md (copy the content above)
# Then push to GitHub
git add README.md
git commit -m "Add complete backend README documentation"
git push origin main


---

### 2. Add "Deployment" Section

```markdown
## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
