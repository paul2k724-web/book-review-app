# Book Review Application - Final Project

A complete REST API application for managing books and reviews, built with Node.js, Express, and JWT authentication.

## 📋 Project Description

This is a full-featured Book Review Application that allows users to:
- Browse books by ISBN, author, or title
- View book reviews
- Register and login with JWT authentication
- Add, modify, and delete their own book reviews

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone or download this repository**
```bash
cd book-review-app
```

2. **Install dependencies**
```bash
npm install
```

This will install:
- express
- jsonwebtoken
- body-parser
- axios
- express-session
- nodemon (dev dependency)

## 🏃 Running the Server

### Development mode (with auto-restart)
```bash
npm run dev
```

### Production mode
```bash
npm start
```

The server will start on **http://localhost:5000**

## 📡 API Endpoints

### Public Endpoints (No Authentication Required)

#### Task 1: Get all books
```
GET /api/books
```

#### Task 2: Get book details by ISBN
```
GET /api/books/isbn/:isbn
Example: GET /api/books/isbn/9780451524935
```

#### Task 3: Get books by author
```
GET /api/books/author/:author
Example: GET /api/books/author/George%20Orwell
```

#### Task 4: Get books by title
```
GET /api/books/title/:title
Example: GET /api/books/title/Harry%20Potter
```

#### Task 5: Get book reviews
```
GET /api/books/review/:isbn
Example: GET /api/books/review/9780451524935
```

### Authentication Endpoints

#### Task 6: Register a new user
```
POST /api/user/register
Content-Type: application/json

Body:
{
  "username": "testuser",
  "password": "password123"
}
```

#### Task 7: Login
```
POST /api/user/login
Content-Type: application/json

Body:
{
  "username": "testuser",
  "password": "password123"
}

Response includes JWT token in session
```

### Protected Endpoints (Requires Authentication)

#### Task 8: Add or modify a book review
```
PUT /api/auth/review/:isbn
Content-Type: application/json
Authorization: JWT token (stored in session)

Body:
{
  "review": "This is an excellent book!"
}
```

#### Task 9: Delete own book review
```
DELETE /api/auth/review/:isbn
Authorization: JWT token (stored in session)
```

## 🧪 Testing with Axios

Run the Axios test scripts to verify the API functionality:

### Task 10: Get all books (async/await)
```bash
node axios-tests/getAllBooks.js
```

### Task 11: Search by ISBN (Promises)
```bash
node axios-tests/getByISBN.js
```

### Task 12: Search by author (async/await)
```bash
node axios-tests/getByAuthor.js
```

### Task 13: Search by title (Promises)
```bash
node axios-tests/getByTitle.js
```

## 📸 Testing with Postman

### Required Screenshots for Grading

1. **1-getallbooks.png** - GET /api/books
2. **2-gedetailsISBN.png** - GET /api/books/isbn/:isbn
3. **3-getbooksbyauthor.png** - GET /api/books/author/:author
4. **4-getbooksbytitle.png** - GET /api/books/title/:title
5. **5-getbookreview.png** - GET /api/books/review/:isbn
6. **6-registeruser.png** - POST /api/user/register
7. **7-loginuser.png** - POST /api/user/login
8. **8-addreview.png** - PUT /api/auth/review/:isbn
9. **9-deletereview.png** - DELETE /api/auth/review/:isbn
10. **task10.png** - Axios getAllBooks.js output
11. **task11.png** - Axios getByISBN.js output
12. **task12.png** - Axios getByAuthor.js output
13. **task13.png** - Axios getByTitle.js output

Save all screenshots in the `screenshots/` folder.

## 📁 Project Structure

```
book-review-app/
│
├── server.js              # Main server file
├── package.json           # Project dependencies
├── README.md             # This file
│
├── data/
│   └── books.js          # Book data storage
│
├── routes/
│   ├── general.js        # Public and protected routes
│   └── users.js          # Authentication routes
│
├── middleware/
│   └── auth.js           # JWT authentication middleware
│
├── axios-tests/
│   ├── getAllBooks.js    # Task 10: async/await
│   ├── getByISBN.js      # Task 11: Promises
│   ├── getByAuthor.js    # Task 12: async/await
│   └── getByTitle.js     # Task 13: Promises
│
└── screenshots/          # Postman test screenshots
```

## 🔐 Authentication Flow

1. **Register** a new user via `/api/user/register`
2. **Login** with credentials via `/api/user/login`
3. JWT token is generated and stored in session
4. Use authenticated endpoints with the session
5. Token expires after 1 hour

## 📤 GitHub Preparation (Task 14)

### Initialize Git Repository

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Book Review Application"

# Add remote repository (replace with your GitHub repo URL)
git remote add origin https://github.com/yourusername/book-review-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🎯 Grading Checklist

- [x] Task 1: Get all books
- [x] Task 2: Get book by ISBN
- [x] Task 3: Get books by author
- [x] Task 4: Get books by title
- [x] Task 5: Get book reviews
- [x] Task 6: Register user
- [x] Task 7: Login user with JWT
- [x] Task 8: Add/modify review (authenticated)
- [x] Task 9: Delete review (authenticated)
- [x] Task 10: Axios async/await (all books)
- [x] Task 11: Axios Promises (ISBN search)
- [x] Task 12: Axios async/await (author search)
- [x] Task 13: Axios Promises (title search)
- [x] Task 14: GitHub repository

## 👨‍💻 Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **JWT** - Authentication tokens
- **Axios** - HTTP client for testing
- **Express-Session** - Session management
- **Body-Parser** - Request body parsing

## 📝 Notes

- All endpoints return JSON responses
- Reviews are user-specific (username is the key)
- Users can only delete their own reviews
- JWT tokens are stored in session storage
- Sessions expire after 1 hour

## 🤝 Support

For any issues or questions, refer to the CognitiveClass course materials or instructor.

---

**Author**: Your Name  
**Course**: CognitiveClass Final Project  
**Date**: 2026
