# Postman Testing Guide - Book Review Application

## 📸 Screenshot Requirements

You need to take **13 screenshots** total for grading. Save them in the `screenshots/` folder with EXACT filenames.

---

## Public API Tests (Tasks 1-5)

### ✅ Task 1: Get all books
**Screenshot:** `1-getallbooks.png`

**Request:**
```
Method: GET
URL: http://localhost:5000/api/books
```

**Expected Response:** (Status 200)
```json
{
  "9780141439518": {
    "isbn": "9780141439518",
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "reviews": {}
  },
  ...
}
```

---

### ✅ Task 2: Get book details by ISBN
**Screenshot:** `2-gedetailsISBN.png`

**Request:**
```
Method: GET
URL: http://localhost:5000/api/books/isbn/9780451524935
```

**Expected Response:** (Status 200)
```json
{
  "isbn": "9780451524935",
  "title": "1984",
  "author": "George Orwell",
  "reviews": {
    "john_doe": "A chilling dystopian masterpiece that remains relevant today.",
    "jane_smith": "Orwell's vision is both terrifying and prophetic."
  }
}
```

---

### ✅ Task 3: Get books by author
**Screenshot:** `3-getbooksbyauthor.png`

**Request:**
```
Method: GET
URL: http://localhost:5000/api/books/author/J.K. Rowling
```

**Expected Response:** (Status 200)
```json
[
  {
    "isbn": "9780545010221",
    "title": "Harry Potter and the Deathly Hallows",
    "author": "J.K. Rowling",
    "reviews": { ... }
  },
  {
    "isbn": "9780747532699",
    "title": "Harry Potter and the Philosopher's Stone",
    "author": "J.K. Rowling",
    "reviews": { ... }
  }
]
```

---

### ✅ Task 4: Get books by title
**Screenshot:** `4-getbooksbytitle.png`

**Request:**
```
Method: GET
URL: http://localhost:5000/api/books/title/Harry Potter
```

**Expected Response:** (Status 200)
```json
[
  {
    "isbn": "9780545010221",
    "title": "Harry Potter and the Deathly Hallows",
    ...
  },
  {
    "isbn": "9780747532699",
    "title": "Harry Potter and the Philosopher's Stone",
    ...
  }
]
```

---

### ✅ Task 5: Get book reviews
**Screenshot:** `5-getbookreview.png`

**Request:**
```
Method: GET
URL: http://localhost:5000/api/books/review/9780451524935
```

**Expected Response:** (Status 200)
```json
{
  "john_doe": "A chilling dystopian masterpiece that remains relevant today.",
  "jane_smith": "Orwell's vision is both terrifying and prophetic."
}
```

---

## Authentication Tests (Tasks 6-7)

### ✅ Task 6: Register new user
**Screenshot:** `6-registeruser.png`

**Request:**
```
Method: POST
URL: http://localhost:5000/api/user/register
Headers:
  Content-Type: application/json
Body (JSON):
{
  "username": "testuser",
  "password": "password123"
}
```

**Expected Response:** (Status 201)
```json
{
  "message": "User successfully registered. You can now login."
}
```

---

### ✅ Task 7: Login user
**Screenshot:** `7-loginuser.png`

**Request:**
```
Method: POST
URL: http://localhost:5000/api/user/login
Headers:
  Content-Type: application/json
Body (JSON):
{
  "username": "testuser",
  "password": "password123"
}
```

**Expected Response:** (Status 200)
```json
{
  "message": "User successfully logged in",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**IMPORTANT:** After this request, the JWT token is stored in your session. You need to keep the same session for Tasks 8 and 9.

---

## Protected API Tests (Tasks 8-9)

⚠️ **CRITICAL:** You MUST be logged in (completed Task 7) before testing these endpoints.

### ✅ Task 8: Add or modify review
**Screenshot:** `8-addreview.png`

**Request:**
```
Method: PUT
URL: http://localhost:5000/api/auth/review/9780545010221
Headers:
  Content-Type: application/json
Body (JSON):
{
  "review": "Amazing book! The finale was perfect!"
}
```

**Expected Response:** (Status 200)
```json
{
  "message": "Review successfully added/updated",
  "reviews": {
    "testuser": "Amazing book! The finale was perfect!",
    "potter_fan": "Epic conclusion to an amazing series!",
    ...
  }
}
```

---

### ✅ Task 9: Delete own review
**Screenshot:** `9-deletereview.png`

**Request:**
```
Method: DELETE
URL: http://localhost:5000/api/auth/review/9780545010221
```

**Expected Response:** (Status 200)
```json
{
  "message": "Review successfully deleted",
  "reviews": {
    "potter_fan": "Epic conclusion to an amazing series!",
    "wizard_reader": "Satisfying ending with emotional moments."
  }
}
```

**Note:** Your review (testuser) should be removed.

---

## Axios Tests (Tasks 10-13)

### ✅ Task 10: Get all books (async/await)
**Screenshot:** `task10.png`

**Command:**
```bash
node axios-tests/getAllBooks.js
```

**Expected Output:**
```
Fetching all books...

Status: 200
All Books:
{
  "9780141439518": {
    "isbn": "9780141439518",
    ...
  }
}
```

---

### ✅ Task 11: Search by ISBN (Promises)
**Screenshot:** `task11.png`

**Command:**
```bash
node axios-tests/getByISBN.js
```

**Expected Output:**
```
Searching for book with ISBN: 9780451524935...

Status: 200
Book Details:
{
  "isbn": "9780451524935",
  "title": "1984",
  ...
}
```

---

### ✅ Task 12: Search by author (async/await)
**Screenshot:** `task12.png`

**Command:**
```bash
node axios-tests/getByAuthor.js
```

**Expected Output:**
```
Searching for books by author: J.K. Rowling...

Status: 200
Books by Author:
[
  {
    "isbn": "9780545010221",
    ...
  }
]
```

---

### ✅ Task 13: Search by title (Promises)
**Screenshot:** `task13.png`

**Command:**
```bash
node axios-tests/getByTitle.js
```

**Expected Output:**
```
Searching for books with title: "Harry Potter"...

Status: 200
Books by Title:
[
  {
    "isbn": "9780545010221",
    ...
  }
]
```

---

## 🎯 Checklist Before Submission

- [ ] All 13 screenshots saved with EXACT filenames
- [ ] Screenshots are clear and readable
- [ ] All API responses show Status 200/201
- [ ] Task 8-9 show you're logged in as "testuser"
- [ ] Axios tests show terminal output with data
- [ ] Screenshots folder is in project root

---

## 💡 Tips

1. **Use Postman Collections**: Group all requests in a collection for easy testing
2. **Session Persistence**: Don't close Postman between Tasks 7-9
3. **Error Screenshots**: If you get errors, fix them before taking screenshots
4. **Terminal Screenshots**: Use full terminal window for Axios tests
5. **File Naming**: Double-check exact filenames (case-sensitive)

---

## 🚨 Common Issues

**Issue:** Task 8-9 returns "User not logged in"
**Solution:** Complete Task 7 first and don't close Postman

**Issue:** Axios tests show connection errors
**Solution:** Make sure server is running (`npm start`)

**Issue:** Book not found errors
**Solution:** Check ISBN/author/title spelling matches data/books.js

---

Good luck with your grading! 🎓
