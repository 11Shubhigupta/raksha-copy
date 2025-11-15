const mongoose = require("mongoose");

const sosAlertSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null, // allow anonymous
  },

  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    address: { type: String, default: "" },
  },

  triggerType: {
    type: String,
    enum: ["gesture", "face", "voice", "volume", "manual"],
    default: "manual",
  },

  timestamp: {
    type: Date,
    default: Date.now,
  },

  sentTo: {
    type: Array,
    default: [], // empty
  },
});

sosAlertSchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model("SOSAlert", sosAlertSchema);
