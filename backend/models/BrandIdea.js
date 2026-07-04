const mongoose = require('mongoose');

const BrandIdeaSchema = new mongoose.Schema({
  userId: {
    type: String, // String representation so it works seamlessly for both MongoDB ObjectIds and In-Memory fallbacks
    required: true,
  },
  businessName: {
    type: String,
    required: true,
    trim: true,
  },
  industry: {
    type: String,
    required: true,
    trim: true,
  },
  ideas: {
    type: Object, // Stores JSON response containing tagline, logoConcept, palette, strategy details
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('BrandIdea', BrandIdeaSchema);
