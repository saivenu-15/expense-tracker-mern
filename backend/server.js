const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Import our Models
const User = require('./models/User');
const Expense = require('./models/Expense');

// 1. Load Environment Variables (secret settings)
dotenv.config();

// 2. Initialize the Express App
const app = express();

// 3. Middlewares (Helpers)
app.use(cors()); // Allows our frontend to talk to this backend
app.use(express.json()); // Allows our server to understand JSON data

// 4. Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB connected successfully!');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        process.exit(1); // Exit if database connection fails
    }
};

// Call the connection function
connectDB();

// --- API Routes ---

// 1. Health Check
app.get('/health', (req, res) => {
    res.json({
        status: "UP",
        message: "Server is running smoothly!",
        database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
    });
});

// 2. Signup - Create New User
app.post('/api/signup', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validation
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required!" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists! Please choose a different one." });
        }

        // Create new user (password will be hashed automatically by the User model)
        const newUser = await User.create({ username, password });
        console.log(`✅ New user registered: ${username}`);

        // Don't send password back to client
        const userResponse = {
            _id: newUser._id,
            username: newUser.username,
            createdAt: newUser.createdAt
        };

        res.status(201).json({
            message: "User created successfully!",
            user: userResponse
        });
    } catch (error) {
        console.error('Signup error:', error);
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: "Server error during signup" });
    }
});

// 3. Login - Authenticate User
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validation
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required!" });
        }

        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Verify password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        console.log(`👤 User logged in: ${username}`);

        // Don't send password back to client
        const userResponse = {
            _id: user._id,
            username: user.username
        };

        res.json({
            message: "Login successful!",
            user: userResponse
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: "Server error during login" });
    }
});

// 4. Get User's Expenses (Filtered by userId)
app.get('/api/expenses', async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({ message: "User ID is required!" });
        }

        console.log(`📋 Fetching expenses for user: ${userId}`);
        const expenses = await Expense.find({ userId }).sort({ createdAt: -1 }); // Newest first

        res.json(expenses);
    } catch (error) {
        console.error('Error fetching expenses:', error);
        res.status(500).json({ message: "Error fetching expenses" });
    }
});

// 5. Add New Expense (Linked to User)
app.post('/api/expenses', async (req, res) => {
    try {
        const { name, amount, type, date, userId } = req.body;

        // Validation
        if (!name || !amount || !type || !userId) {
            return res.status(400).json({ message: "Please provide name, amount, type, and userId!" });
        }

        // Create new expense in database
        const newExpense = await Expense.create({
            name,
            amount: parseFloat(amount),
            type,
            date: date || new Date().toISOString().split('T')[0],
            userId
        });

        console.log("✅ New expense added:", newExpense);
        res.status(201).json(newExpense);
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ message: "Error adding expense" });
    }
});

// 6. Delete an Expense (Verify ownership)
app.delete('/api/expenses/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { userId } = req.query;

        if (!userId) {
            return res.status(400).json({ message: "User ID is required!" });
        }

        // Find expense and verify it belongs to the user
        const expense = await Expense.findOne({ _id: id, userId });

        if (!expense) {
            return res.status(404).json({ message: "Expense not found or you don't have permission to delete it" });
        }

        await Expense.findByIdAndDelete(id);

        console.log("🗑️ Expense deleted:", expense);
        res.json({ message: "Expense deleted successfully", expense });
    } catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ message: "Error deleting expense" });
    }
});

// 7. Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is awake and listening on http://localhost:${PORT}`);
});
