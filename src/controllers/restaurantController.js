const Restaurant = require('../models/restaurantModel');

// @desc    Register a new restaurant
// @route   POST /api/restaurants
exports.createRestaurant = async (req, res) => {
  try {
    // The request body should now match the new schema structure
    const newRestaurant = await Restaurant.create(req.body);
    res.status(201).json({
      success: true,
      data: newRestaurant,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all restaurants (with filtering)
// @route   GET /api/restaurants
exports.getRestaurants = async (req, res) => {
  try {
    let query = {};

    // Filter by cooking type (e.g., ?cookingType=Americana)
    if (req.query.cookingType) {
      query.cookingType = { $regex: req.query.cookingType, $options: 'i' };
    }

    // Filter by city (e.g., ?city=Chicago)
    // Note: we query the nested field with "dot notation"
    if (req.query.city) {
      query['address.city'] = { $regex: req.query.city, $options: 'i' };
    }

    const restaurants = await Restaurant.find(query);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error del servidor' });
  }
};

// NOTE: The function 'addCommentAndRating' has been removed
// because the new data model does not support comments or ratings in the same way.