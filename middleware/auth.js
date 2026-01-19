const jwt = require('jsonwebtoken');

// Secret key for JWT (in production, use environment variable)
const SECRET_KEY = "fingerprint_customer";

// Middleware to verify JWT token from session
const authenticateToken = (req, res, next) => {
    // Get token from session
    const token = req.session.authorization?.accessToken;

    if (!token) {
        return res.status(403).json({ message: "User not logged in" });
    }

    // Verify token
    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Invalid or expired token" });
        }

        // Attach user info to request
        req.user = user;
        next();
    });
};

module.exports = { authenticateToken, SECRET_KEY };
