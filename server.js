const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');

// Charge environment variables
dotenv.config();

// connect to database
connectDB();

const app = express();

// middleware to parse JSON bodies
app.use(express.json());

// Import and mount restaurant routes
const restaurantRoutes = require('./src/routes/restaurantRoutes');
app.use('/api/restaurants', restaurantRoutes); // Changed base route

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Tattler server running on port ${PORT}`);
});