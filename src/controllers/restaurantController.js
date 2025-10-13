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
//New function added to get restaurants near a specific location
// @desc    Get restaurants near a specific location
// @route   GET /api/restaurants/nearby?lng=...&lat=...&distance=...
exports.getRestaurantsNearMe = async (req, res) => {
  try {
    const { lng, lat, distance } = req.query;

    if (!lng || !lat || !distance) {
      return res.status(400).json({ success: false, error: 'Por favor, proporciona longitud, latitud y distancia.' });
    }

    const longitude = parseFloat(lng);
    const latitude = parseFloat(lat);
    const radius = parseFloat(distance) / 6378.1; // Radius in radians (distance in km / Earth's radius in km)

    const restaurants = await Restaurant.find({
      location: {
        $geoWithin: { $centerSphere: [[longitude, latitude], radius] }
      }
    });

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error del servidor' });
  }
};

//New function added to get top-rated restaurants by cooking type
// @desc    Get top-rated restaurants by cooking type
// @route   GET /api/restaurants/top-rated?cookingType=...
exports.getTopRatedRestaurants = async (req, res) => {
  try {
    const { cookingType } = req.query;

    if (!cookingType) {
      return res.status(400).json({ success: false, error: 'Por favor, proporciona un tipo de cocina (cookingType).' });
    }

    // 1. Define the pipeline or aggregation stages
    const pipeline = [
      {
        // Stage 1: $match - Filter only those that match the cooking type
        $match: { cookingType: { $regex: cookingType, $options: 'i' } }
      },
      {
        // Stage 2: $sort - Order by rating in descending order
        $sort: { qualification: -1 } // -1 for descending, 1 for ascending
      },
      {
        // Stage 3 (Optional): $limit - Return just the top 5
        $limit: 5
      }
    ];

    // 2. Execute the pipeline with the aggregate method
    const restaurants = await Restaurant.aggregate(pipeline);

    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });

  } catch (error) {
    res.status(500).json({ success: false, error: 'Error del servidor' });
  }
};
