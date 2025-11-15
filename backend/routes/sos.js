const express = require("express");
const jwt = require("jsonwebtoken");
const SOSAlert = require("../models/SOSAlert");
const User = require("../models/User");

const router = express.Router();

/**
 * 🧩 Optional JWT Authentication Middleware
 */
const tryAuth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.userId);   // ✅ FIXED
    }
  } catch (err) {
    req.user = null;
  }
  next();
};

/**
 * ✅ Health Check
 */
router.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "🚨 SOS API is live" });
});

/**
 * ✅ Create & Save SOS Alert
 */
router.post("/send", tryAuth, async (req, res) => {
  try {
    const { latitude, longitude, address, triggerType, userId } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Latitude and Longitude are required",
      });
    }

    console.log("📩 Incoming SOS:", {
      latitude,
      longitude,
      address,
      triggerType,
      user: req.user ? req.user.email : "Anonymous",
    });

    let alertDoc;

    try {
      alertDoc = new SOSAlert({
        userId: req.user?._id || userId || null,       // ✅ FIXED FIELD NAME
        location: { latitude, longitude, address },
        triggerType: triggerType || "manual",
        timestamp: new Date(),
      });

      await alertDoc.save();
      console.log("✅ SOS saved successfully");
    } catch (err) {
      console.error("❌ MongoDB Save Error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Database error while saving SOS",
      });
    }

    return res.status(201).json({
      success: true,
      message: "🚨 SOS alert received successfully",
      data: alertDoc,
    });
  } catch (error) {
    console.error("❌ SOS Server Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error while processing SOS",
    });
  }
});

/**
 * ✅ Fetch SOS History
 */
router.get("/history/:userId", async (req, res) => {      // ✅ FIXED PARAM
  try {
    const { userId } = req.params;

    console.log(`📥 Fetching SOS history for user: ${userId}`);

    const alerts = await SOSAlert.find({ userId })        // ✅ FIXED FIELD NAME
      .sort({ timestamp: -1 });

    return res.status(200).json(alerts);
  } catch (err) {
    console.error("❌ Error fetching SOS history:", err.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching SOS history",
    });
  }
});

module.exports = router;
