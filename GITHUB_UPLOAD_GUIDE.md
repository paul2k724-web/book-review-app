# Git Commands for GitHub Upload

## Step-by-Step Instructions

### 1. Initialize Git Repository
```bash
git init
```

### 2. Add All Files
```bash
git add .
```

### 3. Commit Files
```bash
git commit -m "Initial commit: Book Review Application with all 14 tasks completed"
```

### 4. Create Main Branch (if needed)
```bash
git branch -M main
```

### 5. Add Remote Repository
**Replace `yourusername` with your actual GitHub username**
```bash
git remote add origin https://github.com/yourusername/book-review-app.git
```

### 6. Push to GitHub
```bash
git push -u origin main
```

---

## Creating GitHub Repository

Before running the above commands, create a repository on GitHub:

1. Go to https://github.com
2. Click the **+** icon in top-right corner
3. Select **New repository**
4. Repository name: `book-review-app`
5. Description: `CognitiveClass Final Project - Book Review Application`
6. Keep it **Public**
7. **DO NOT** check "Initialize with README" (we already have one)
8. Click **Create repository**
9. Copy the repository URL (it will be like: `https://github.com/yourusername/book-review-app.git`)
10. Use that URL in step 5 above

---

## Verification

After pushing, verify your repository contains:
- [ ] server.js
- [ ] package.json
- [ ] README.md
- [ ] routes/ folder (general.js, users.js)
- [ ] middleware/ folder (auth.js)
- [ ] data/ folder (books.js)
- [ ] axios-tests/ folder (4 test files)
- [ ] .gitignore

**Note:** `node_modules/` should NOT be in GitHub (it's in .gitignore)

---

## Repository URL for Submission

After pushing, your submission URL will be:
```
https://github.com/yourusername/book-review-app
```

Submit this URL for Task 14.

---

## Alternative: Using GitHub Desktop

If you prefer a GUI:
1. Download GitHub Desktop: https://desktop.github.com/
2. Open GitHub Desktop
3. File → Add Local Repository
4. Select your `book-review-app` folder
5. Click "Publish repository"
6. Uncheck "Keep this code private"
7. Click "Publish Repository"

Done! ✅
