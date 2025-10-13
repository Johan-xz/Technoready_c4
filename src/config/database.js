const mongoose = require('mongoose');

/**
 * async function to connect to MongoDB.
 * Uses the MONGO_URI environment variable.
 * If the connection fails, it logs an error and stops the application.
 */
const connectDB = async () => {
  try {
    // Try to connect to the database using the URI from the .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // If the connection is successful, log a message to the console
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If there's an error during the connection, log it to the console
    console.error(`Error: ${error.message}`);

    // Stop the application with an error code
    process.exit(1);
  }
};

module.exports = connectDB;