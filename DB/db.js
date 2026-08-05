require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoUrl = process.env.MONGODB_URI || process.env.URL || 'mongodb://127.0.0.1:27017/billing';
        await mongoose.connect(mongoUrl);
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("Local MongoDB connection failed:", err.message);
        throw err;
    }
}

module.exports = { connectDB };
