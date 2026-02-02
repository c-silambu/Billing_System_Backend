require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log("MONGO URI =", process.env.URL);

        // Corrected: process.env.URL is passed inside the parentheses
        await mongoose.connect(process.env.URL); 
        console.log("db connected successfully");   
    } catch (err) {
        console.log("Database connection error:", err);
        process.exit(1); // Optional: stops the server if DB fails
    }
}

module.exports = { connectDB };