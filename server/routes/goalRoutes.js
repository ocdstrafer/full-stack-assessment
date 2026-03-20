const express = require('express');
const Goal = require('../models/Goal');
const Event = require('../models/Event');
const router = express.Router();

// GET /api/goals — Get all 17 SDGs
router.get('/', async (req, res) => {
    try {
        const goals = await Goal.find().sort({ number: 1 });

        // Add event count for each goal
        const goalsWithCounts = await Promise.all(
            goals.map(async (goal) => {
                const eventCount = await Event.countDocuments({ goalNumber: goal.number });
                return {
                    ...goal.toObject(),
                    eventCount
                };
            })
        );

        res.json(goalsWithCounts);
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// GET /api/goals/:number — Get single SDG by number
router.get('/:number', async (req, res) => {
    try {
        const goal = await Goal.findOne({ number: parseInt(req.params.number) });

        if (!goal) {
            return res.status(404).json({ message: 'Goal not found' });
        }

        // Get events for this goal
        const events = await Event.find({ goalNumber: goal.number }).sort({ date: 1 });

        res.json({
            ...goal.toObject(),
            events
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

module.exports = router;
