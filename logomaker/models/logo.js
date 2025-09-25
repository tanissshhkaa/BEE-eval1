const mongoose = require('mongoose');

const LogoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  logoData: { // We will store the logo's data as a string (e.g., SVG or JSON)
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId, // Links to a User's ID
    ref: 'User', // Refers to the 'User' model
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Logo', LogoSchema);