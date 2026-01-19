const express = require('express');
const jwt = require('jsonwebtoken');
const { SECRET_KEY } = require('../middleware/auth');

const router = express.Router();

// In-memory user storage (in production, use a database)
let users = [];

// Check if user exists
const doesUserExist = (username) => {
    return users.some(user => user.username === username);
};

// Task 6: Register a new user
router.post('/register', (req, res) => {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    // Check if user already exists
    if (doesUserExist(username)) {
        return res.status(409).json({ message: "User already exists" });
    }

    // Register new user
    users.push({ username, password });
    return res.status(201).json({ message: "User successfully registered. You can now login." });
});

// Task 7: Login as registered user
router.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    // Find user
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: "Invalid username or password" });
    }

    // Generate JWT token
    const accessToken = jwt.sign(
        { username: user.username },
        SECRET_KEY,
        { expiresIn: '1h' }
    );

    // Store token in session
    req.session.authorization = {
        accessToken,
        username: user.username
    };

    return res.status(200).json({
        message: "User successfully logged in",
        token: accessToken
    });
});

module.exports = router;
