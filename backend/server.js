
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Home route
app.get("/", (req, res) => {
    res.send("User Authentication & JWT Backend is Running!");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected route
app.get("/api/protected", authMiddleware, (req, res) => {
    res.json({
        message: "Welcome! You accessed a protected route.",
        userId: req.user.id
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
