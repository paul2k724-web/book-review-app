# 📝 Quick Reference - Book Review Application

## 🚀 Quick Start Commands

### Install Dependencies
```bash
npm install
```

### Start Server
```bash
npm start
```
Server will run on: **http://localhost:5000**

### Development Mode (auto-restart)
```bash
npm run dev
```

---

## 🔥 All 14 Tasks - Quick Reference

| # | Method | Endpoint | Description |
|---|--------|----------|-------------|
| 1 | GET | `/api/books` | Get all books |
| 2 | GET | `/api/books/isbn/:isbn` | Get book by ISBN |
| 3 | GET | `/api/books/author/:author` | Get books by author |
| 4 | GET | `/api/books/title/:title` | Get books by title |
| 5 | GET | `/api/books/review/:isbn` | Get book reviews |
| 6 | POST | `/api/user/register` | Register new user |
| 7 | POST | `/api/user/login` | Login user (JWT) |
| 8 | PUT | `/api/auth/review/:isbn` | Add/modify review ⚠️ |
| 9 | DELETE | `/api/auth/review/:isbn` | Delete review ⚠️ |

⚠️ = Requires authentication (login first)

---

## 🧪 Test Axios Scripts

```bash
node axios-tests/getAllBooks.js      # Task 10 (async/await)
node axios-tests/getByISBN.js        # Task 11 (Promises)
node axios-tests/getByAuthor.js      # Task 12 (async/await)
node axios-tests/getByTitle.js       # Task 13 (Promises)
```

---

## 📸 Screenshot Filenames (EXACT)

Save in `screenshots/` folder with these exact names:

```
1-getallbooks.png
2-gedetailsISBN.png
3-getbooksbyauthor.png
4-getbooksbytitle.png
5-getbookreview.png
6-registeruser.png
7-loginuser.png
8-addreview.png
9-deletereview.png
task10.png
task11.png
task12.png
task13.png
```

---

## 🔐 Sample Authentication Flow

### Register
```json
POST http://localhost:5000/api/user/register
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

### Login
```json
POST http://localhost:5000/api/user/login
Content-Type: application/json

{
  "username": "testuser",
  "password": "password123"
}
```

### Add Review (after login)
```json
PUT http://localhost:5000/api/auth/review/9780545010221
Content-Type: application/json

{
  "review": "Amazing book!"
}
```

---

## 📚 Sample ISBNs

```
9780141439518 - Pride and Prejudice (Jane Austen)
9780451524935 - 1984 (George Orwell)
9780545010221 - Harry Potter and the Deathly Hallows (J.K. Rowling)
9780743273565 - The Great Gatsby (F. Scott Fitzgerald)
9780747532699 - Harry Potter and the Philosopher's Stone (J.K. Rowling)
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` |
| "Port 5000 in use" | Change PORT in server.js or kill process |
| "User not logged in" (Task 8/9) | Login first (Task 7) |
| Axios connection error | Make sure server is running |

---

## 📤 GitHub Upload (Task 14)

```bash
git init
git add .
git commit -m "Book Review Application - All 14 tasks"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/book-review-app.git
git push -u origin main
```

**Full guide:** See [GITHUB_UPLOAD_GUIDE.md](file:///c:/Users/paula/Downloads/book-review-app/GITHUB_UPLOAD_GUIDE.md)

---

## 📖 Documentation Files

- **[README.md](file:///c:/Users/paula/Downloads/book-review-app/README.md)** - Full project documentation
- **[POSTMAN_TESTING_GUIDE.md](file:///c:/Users/paula/Downloads/book-review-app/POSTMAN_TESTING_GUIDE.md)** - Detailed testing guide with examples
- **[GITHUB_UPLOAD_GUIDE.md](file:///c:/Users/paula/Downloads/book-review-app/GITHUB_UPLOAD_GUIDE.md)** - Git commands for submission
- **QUICK_REFERENCE.md** - This file

---

**Good luck with your exam! 🎓**
