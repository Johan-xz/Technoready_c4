const express = require('express');
const router = express.Router();

const {
  createRestaurant,
  getRestaurants,
} = require('../controllers/restaurantController'); // We no longer import addCommentAndRating

// The routes are now simpler
router.route('/')
  .post(createRestaurant)
  .get(getRestaurants);

// We have removed the '/:id/comments' route

module.exports = router;