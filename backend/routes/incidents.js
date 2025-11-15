const express = require('express');
const Incident = require('../models/Incident');
const router = express.Router();

// Get all incidents (always return array)
router.get('/', async (req, res) => {
  try {
    const { type, startDate, endDate, verified, limit = 50 } = req.query;
    let filter = {};

    if (type && type !== 'all') filter.type = type;
    if (startDate || endDate) {
      filter.timestamp = {};
      if (startDate) filter.timestamp.$gte = new Date(startDate);
      if (endDate) filter.timestamp.$lte = new Date(endDate);
    }
    if (verified !== undefined) filter.verified = verified === 'true';

    const incidents = await Incident.find(filter)
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .lean();

    res.json(incidents); // Always return array
  } catch (error) {
    console.error('Incidents fetch error:', error);
    res.status(500).json({ error: 'Server error while fetching incidents' });
  }
});

// Report new incident
router.post('/report', async (req, res) => {
  try {
    const { type, description, latitude, longitude, address, anonymous } = req.body;
    if (!type || !latitude || !longitude) {
      return res.status(400).json({ error: 'Type and location required' });
    }

    const incident = new Incident({
      type,
      description: description || '',
      location: { latitude, longitude, address: address || '' },
      anonymous: anonymous !== false,
      timestamp: new Date(),
    });

    await incident.save();
    res.status(201).json(incident);
  } catch (error) {
    console.error('Incident report error:', error);
    res.status(500).json({ error: 'Server error while reporting incident' });
  }
});

// Verify an incident
router.post('/verify/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const incident = await Incident.findById(id);
    if (!incident) return res.status(404).json({ error: 'Incident not found' });

    incident.verificationCount += 1;
    if (incident.verificationCount >= 3) incident.verified = true;

    await incident.save();
    res.json(incident);
  } catch (error) {
    console.error('Incident verify error:', error);
    res.status(500).json({ error: 'Server error while verifying incident' });
  }
});

module.exports = router;
