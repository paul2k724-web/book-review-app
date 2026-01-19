const express = require('express');
const books = require('../data/books');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Task 1: Get all books available in the bookshop
router.get('/books', (req, res) => {
    return res.status(200).json(books);
});

// Task 2: Get book details based on ISBN
router.get('/books/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book);
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});

// Task 3: Get all books by author
router.get('/books/author/:author', (req, res) => {
    const author = req.params.author;
    const booksByAuthor = Object.values(books).filter(
        book => book.author.toLowerCase() === author.toLowerCase()
    );

    if (booksByAuthor.length > 0) {
        return res.status(200).json(booksByAuthor);
    } else {
        return res.status(404).json({ message: "No books found by this author" });
    }
});

// Task 4: Get all books based on title
router.get('/books/title/:title', (req, res) => {
    const title = req.params.title;
    const booksByTitle = Object.values(books).filter(
        book => book.title.toLowerCase().includes(title.toLowerCase())
    );

    if (booksByTitle.length > 0) {
        return res.status(200).json(booksByTitle);
    } else {
        return res.status(404).json({ message: "No books found with this title" });
    }
});

// Task 5: Get book review based on ISBN
router.get('/books/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    const book = books[isbn];

    if (book) {
        return res.status(200).json(book.reviews);
    } else {
        return res.status(404).json({ message: "Book not found" });
    }
});

// Task 8: Add or modify a book review (authenticated users only)
router.put('/auth/review/:isbn', authenticateToken, (req, res) => {
    const isbn = req.params.isbn;
    const { review } = req.body;
    const username = req.user.username;

    if (!review) {
        return res.status(400).json({ message: "Review text is required" });
    }

    const book = books[isbn];

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    // Add or modify review
    book.reviews[username] = review;

    return res.status(200).json({
        message: "Review successfully added/updated",
        reviews: book.reviews
    });
});

// Task 9: Delete a book review (authenticated users only, own reviews only)
router.delete('/auth/review/:isbn', authenticateToken, (req, res) => {
    const isbn = req.params.isbn;
    const username = req.user.username;

    const book = books[isbn];

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    // Check if user has a review for this book
    if (!book.reviews[username]) {
        return res.status(404).json({ message: "Review not found for this user" });
    }

    // Delete the review
    delete book.reviews[username];

    return res.status(200).json({
        message: "Review successfully deleted",
        reviews: book.reviews
    });
});

module.exports = router;
