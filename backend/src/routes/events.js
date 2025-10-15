import { Router } from 'express';
import Event from '../models/Event.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

export default function eventsRoutes({ io, redis }) {
  const router = Router();

  // Get all events
  router.get('/', async (req, res) => {
    try {
      const { page = 1, limit = 20, type, status = 'published', upcoming = false } = req.query;
      const query = { status };
      
      if (type) query.type = type;
      if (upcoming === 'true') {
        query.startTime = { $gte: new Date() };
      }
      
      const events = await Event.find(query)
        .populate('organizer', 'name avatar')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ startTime: upcoming === 'true' ? 1 : -1 });
      
      const total = await Event.countDocuments(query);
      
      res.json({
        events,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      console.error('Get events error:', error);
      res.status(500).json({ error: 'Failed to get events' });
    }
  });

  // Create event
  router.post('/', authenticateToken, requireRole(['alumni']), async (req, res) => {
    try {
      const eventData = {
        ...req.body,
        organizer: req.user._id
      };
      
      const event = new Event(eventData);
      await event.save();
      await event.populate('organizer', 'name avatar');
      
      // Real-time notification to all users
      io.emit('new-event', { event });
      
      res.status(201).json({ message: 'Event created', event });
    } catch (error) {
      console.error('Create event error:', error);
      res.status(500).json({ error: 'Failed to create event' });
    }
  });

  // Get event by ID
  router.get('/:id', async (req, res) => {
    try {
      const event = await Event.findById(req.params.id)
        .populate('organizer', 'name avatar')
        .populate('attendees.user', 'name avatar');
      
      if (!event) {
        return res.status(404).json({ error: 'Event not found' });
      }
      
      res.json({ event });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get event' });
    }
  });

  // Register for event
  router.post('/:id/register', authenticateToken, async (req, res) => {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) {
        return res.status(404).json({ error: 'Event not found' });
      }
      
      await event.addAttendee(req.user._id);
      
      // Award AIS points
      await req.user.addAISPoints(10, 'Event registration');
      
      // Real-time notification to organizer
      io.to(`user:${event.organizer}`).emit('event-registration', {
        event: event._id,
        user: req.user.name
      });
      
      res.json({ message: 'Registered successfully' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // Update event
  router.put('/:id', authenticateToken, async (req, res) => {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) {
        return res.status(404).json({ error: 'Event not found' });
      }
      
      // Check if user is organizer
      if (event.organizer.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Not authorized' });
      }
      
      Object.assign(event, req.body);
      await event.save();
      
      // Notify attendees of updates
      event.attendees.forEach(attendee => {
        io.to(`user:${attendee.user}`).emit('event-updated', { event });
      });
      
      res.json({ message: 'Event updated', event });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update event' });
    }
  });

  return router;
}
