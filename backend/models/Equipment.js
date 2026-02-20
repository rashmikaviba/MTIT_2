const mongoose = require('mongoose');

/**
 * Equipment schema representing a gym equipment item.
 */
const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    purchaseDate: {
      type: Date,
      required: true,
    },
    condition: {
      type: String,
      enum: ['good', 'fair', 'poor'],
      required: true,
    },
    maintenanceDue: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Equipment', equipmentSchema);

