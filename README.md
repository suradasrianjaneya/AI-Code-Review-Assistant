# AI-Powered Code Review Assistant

## Overview

AI-Powered Code Review Assistant is a full-stack web application that helps developers improve code quality by automatically analyzing code snippets and source files using Large Language Models (LLMs). The platform identifies bugs, security vulnerabilities, performance bottlenecks, code style issues, and best-practice violations, providing structured feedback to developers.

The goal of this project is to simplify the code review process and help developers write cleaner, safer, and more efficient code.

---

## Features

### Authentication

* User Registration
* User Login
* JWT-based Authentication
* Secure Password Hashing using bcrypt

### AI-Powered Code Analysis

* Code Snippet Review
* Source File Upload and Analysis
* Bug Detection
* Security Vulnerability Detection
* Performance Optimization Suggestions
* Code Style and Formatting Recommendations
* Best Practice Validation

### Review Management

* Save Review History
* View Previous Reviews
* Track Code Quality Improvements

### User Experience

* Responsive UI
* Clean Dashboard Interface
* Real-Time Review Results

---

## Tech Stack

### Frontend

* React.js
* Vite
* Axios
* React Router DOM
* CSS / Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication & Security

* JWT (JSON Web Tokens)
* bcryptjs

### AI Integration

* Google Gemini API

### Deployment

* Frontend: Vercel
* Backend: Render

---

## Project Architecture

```text
User
  │
  ▼
React Frontend
  │
  ▼
Express Backend API
  │
  ▼
Gemini AI API
  │
  ▼
MongoDB Database
  │
  ▼
Review Results Returned to User
```

---

## How It Works

1. User submits a code snippet or uploads a source file.
2. Frontend sends the code to the backend API.
3. Backend validates the request.
4. Gemini AI analyzes the code.
5. AI generates structured feedback.
6. Results are stored in MongoDB.
7. Frontend displays review results to the user.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/AI-Code-Review-Assistant.git
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

### Backend (.env)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/signup
POST /api/auth/login
```

### Code Review

```http
POST /api/review
POST /api/upload
```

### Review History

```http
GET /api/reviews
```

---

## Folder Structure

```text
AI-Code-Review-Assistant
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── uploads
│   ├── server.js
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## Future Enhancements

* GitHub Repository Analysis
* Pull Request Review Automation
* AI-Powered Code Fix Suggestions
* Multi-Language Support
* Team Collaboration Features
* Advanced Security Scanning
* Code Quality Score Dashboard

---

## Learning Outcomes

Through this project, I gained hands-on experience with:

* Full-Stack Web Development
* REST API Design
* MongoDB Database Management
* Authentication and Authorization
* AI API Integration
* Prompt Engineering
* Deployment and Cloud Hosting
* Git and GitHub Workflow

---

## Author

**Surada Sri Anjaneya**

Computer Science Engineering Student | Full-Stack Developer | Aspiring Software Engineer
