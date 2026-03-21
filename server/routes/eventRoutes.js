const express = require('express');
const Event = require('../models/Event');
const auth = require('../middleware/auth');
const router = express.Router();

// GET /api/events — Get all events (public, with filters)
router.get('/', async (req, res) => {
    try {
        const { goalNumber, status, search, sortBy } = req.query;
        const filter = {};

        if (goalNumber) filter.goalNumber = parseInt(goalNumber);
        if (status) filter.status = status;
        if (search) filter.title = { $regex: search, $options: 'i' };

        let sortOption = { date: 1 }; // Default: sort by date ascending
        if (sortBy === 'newest') sortOption = { createdAt: -1 };
        if (sortBy === 'oldest') sortOption = { createdAt: 1 };

        const events = await Event.find(filter)
            .sort(sortOption)
            .populate('createdBy', 'name email')
            .populate('attendees', 'name email');

        res.json(events);
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// GET /api/events/stats — Get event statistics
router.get('/stats', async (req, res) => {
    try {
        const totalEvents = await Event.countDocuments();
        const upcomingEvents = await Event.countDocuments({ status: 'upcoming' });
        const completedEvents = await Event.countDocuments({ status: 'completed' });
        const ongoingEvents = await Event.countDocuments({ status: 'ongoing' });

        // Events per SDG goal
        const eventsByGoal = await Event.aggregate([
            { $group: { _id: '$goalNumber', count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);

        // Total attendees across all events
        const totalAttendees = await Event.aggregate([
            { $project: { attendeeCount: { $size: '$attendees' } } },
            { $group: { _id: null, total: { $sum: '$attendeeCount' } } }
        ]);

        res.json({
            totalEvents,
            upcomingEvents,
            completedEvents,
            ongoingEvents,
            eventsByGoal,
            totalAttendees: totalAttendees[0]?.total || 0
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// GET /api/events/:id — Get single event
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
            .populate('attendees', 'name email')
            .populate('createdBy', 'name email');

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.json(event);
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// POST /api/events — Create new event (authenticated)
router.post('/', auth, async (req, res) => {
    try {
        const eventData = {
            ...req.body,
            createdBy: req.user.id
        };

        const event = new Event(eventData);
        await event.save();

        res.status(201).json(event);
    } catch (err) {
        res.status(400).json({ message: 'Validation error: ' + err.message });
    }
});

// PUT /api/events/:id — Update event (authenticated)
router.put('/:id', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if user is the creator or admin
        if (event.createdBy && event.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorised to update this event' });
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json(updatedEvent);
    } catch (err) {
        res.status(400).json({ message: 'Validation error: ' + err.message });
    }
});

// DELETE /api/events/:id — Delete event (authenticated)
router.delete('/:id', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        // Check if user is the creator or admin
        if (event.createdBy && event.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorised to delete this event' });
        }

        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: 'Event deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// POST /api/events/:id/register — Register for an event (authenticated)
router.post('/:id/register', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.status === 'cancelled') {
            return res.status(400).json({ message: 'Cannot register for a cancelled event' });
        }

        if (event.status === 'completed') {
            return res.status(400).json({ message: 'Cannot register for a completed event' });
        }

        // Check if already registered
        if (event.attendees.includes(req.user.id)) {
            return res.status(400).json({ message: 'You are already registered for this event' });
        }

        // Check capacity
        if (event.attendees.length >= event.maxAttendees) {
            return res.status(400).json({ message: 'Event is at full capacity' });
        }

        event.attendees.push(req.user.id);
        await event.save();

        res.json({ message: 'Successfully registered for the event', event });
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

// POST /api/events/:id/unregister — Unregister from an event (authenticated)
router.post('/:id/unregister', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const attendeeIndex = event.attendees.indexOf(req.user.id);
        if (attendeeIndex === -1) {
            return res.status(400).json({ message: 'You are not registered for this event' });
        }

        event.attendees.splice(attendeeIndex, 1);
        await event.save();

        res.json({ message: 'Successfully unregistered from the event', event });
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
});

module.exports = router;
