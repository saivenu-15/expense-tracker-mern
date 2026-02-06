const mongoose = require('mongoose');

// Define the Expense Schema (Structure)
// What information does each expense have?
const expenseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Expense name is required'],
        trim: true
    },
    amount: {
        type: Number,
        required: [true, 'Amount is required'],
        min: [0, 'Amount cannot be negative']
    },
    type: {
        type: String,
        required: true,
        enum: ['income', 'expense'], // Only these two values are allowed
        default: 'expense'
    },
    date: {
        type: String,
        default: () => new Date().toISOString().split('T')[0]
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Link to the User model
        required: false // For now, we'll make it optional
    }
}, {
    timestamps: true
});

// Create the Expense Model
const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;
