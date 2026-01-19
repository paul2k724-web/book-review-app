const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');

// Import routes
const generalRoutes = require('./routes/general');
const userRoutes = require('./routes/users');

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: "fingerprint_customer",
    resave: true,
    saveUninitialized: true,
    cookie: { maxAge: 3600000 } // 1 hour
}));

// Routes
app.use('/api', generalRoutes);  // General routes (public and authenticated)
app.use('/api/user', userRoutes); // User authentication routes

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: "Welcome to the Book Review Application",
        endpoints: {
            register: "POST /api/user/register",
            login: "POST /api/user/login",
            getAllBooks: "GET /api/books",
            getBookByISBN: "GET /api/books/isbn/:isbn",
            getBooksByAuthor: "GET /api/books/author/:author",
            getBooksByTitle: "GET /api/books/title/:title",
            getReviews: "GET /api/books/review/:isbn",
            addReview: "PUT /api/auth/review/:isbn (requires authentication)",
            deleteReview: "DELETE /api/auth/review/:isbn (requires authentication)"
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
