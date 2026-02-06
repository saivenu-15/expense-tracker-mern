const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define the User Schema (Structure)
// What information does a user have?
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
        minlength: [3, 'Username must be at least 3 characters long']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long']
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Hash Password Before Saving
// This runs automatically before saving a user
userSchema.pre('save', async function () {
    // Only hash if the password is new or modified
    if (!this.isModified('password')) {
        return;
    }
    // Generate salt (random data for extra security)
    const salt = await bcrypt.genSalt(10);
    // Hash the password
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to Compare Passwords
// Used during login to check if password is correct
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        throw new Error('Password comparison failed');
    }
};

// Create the User Model
const User = mongoose.model('User', userSchema);

module.exports = User;
