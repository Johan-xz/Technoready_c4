const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
  },
  openingDays: { // Corresponds to "Opening_days"
    type: String,
    required: true,
  },
  schedule: {
    type: String,
  },
  cellphone: { // Corresponds to "cellphone_1"
    type: String, // Storing as String is safer for phone numbers (can include +, -, spaces)
  },
  priceRank: { // Corresponds to "Price_rank"
    type: String,
    required: true,
  },
  // We can group location fields into a nested object for better organization
  address: {
    street: { type: String, required: true },  // "location"
    city: { type: String, required: true },      // "location_state"
    postalCode: { type: String, required: true }, // "location_code"
  },
  cookingType: { // Corresponds to "Cooking_type"
    type: String,
    required: true,
  },
  qualification: {
    type: String, // Kept as String to store "4.1/5 (Google Maps)"
  },
  googleMapsLink: { // Corresponds to "Google_Maps_link"
    type: String,
  },
}, {
  timestamps: true, // This will still add createdAt and updatedAt
});

module.exports = mongoose.model('Restaurant', restaurantSchema);