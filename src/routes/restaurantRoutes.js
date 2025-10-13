const express = require('express');
const router = express.Router();

// 1. Import all necessary functions from the controller
const {
  createRestaurant,
  getRestaurants,
  getRestaurantsNearMe,
  getTopRatedRestaurants,
} = require('../controllers/restaurantController');

// 2. Define routes and connect them to controller functions

// Route to get the list of restaurants (with filters) and to create a new restaurant
router.route('/')
  .get(getRestaurants)
  .post(createRestaurant);

// Route for geospatial search (nearby restaurants)
router.route('/nearme')
  .get(getRestaurantsNearMe);

// Route for advanced search with aggregations (top-rated restaurants)
router.route('/top-rated')
  .get(getTopRatedRestaurants);

// 3. Export the router so it can be used in server.js
module.exports = router;