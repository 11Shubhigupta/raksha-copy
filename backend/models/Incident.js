const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['harassment', 'theft', 'assault', 'accident', 'suspicious', 'other']
  },
  description: {
    type: String,
    maxlength: 500
  },
  location: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    },
    address: {
      type: String,
      default: ''
    }
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  anonymous: {
    type: Boolean,
    default: true
  },
  verified: {
    type: Boolean,
    default: false
  },
  verificationCount: {
    type: Number,
    default: 0
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
});

// ✅ Correct geospatial index (MongoDB expects { type, coordinates } format)
incidentSchema.index({ 'location': '2dsphere' });

module.exports = mongoose.model('Incident', incidentSchema);
