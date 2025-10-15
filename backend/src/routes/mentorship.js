import { Router } from 'express';
import Mentorship from '../models/Mentorship.js';
import { authenticateToken, requireRole } from '../middleware/auth.js';

export default function mentorshipRoutes({ io, redis }) {
  const router = Router();

  // Get available mentorship slots
  router.get('/available', authenticateToken, async (req, res) => {
    try {
      const { page = 1, limit = 20, type = 'flash' } = req.query;
      
      const mentorships = await Mentorship.find({
        status: 'available',
        type,
        scheduledAt: { $gte: new Date() }
      })
        .populate('mentor', 'name avatar currentCompany currentPosition')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ scheduledAt: 1 });
      
      res.json({ mentorships });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get available slots' });
    }
  });

  // Create mentorship slot (mentor only)
  router.post('/slots', authenticateToken, requireRole(['alumni']), async (req, res) => {
    try {
      const { type = 'flash', duration = 15, topic, description, availableSlots } = req.body;
      
      const mentorship = new Mentorship({
        mentor: req.user._id,
        type,
        duration,
        topic,
        description,
        availableSlots: availableSlots.map(slot => ({
          startTime: new Date(slot.startTime),
          endTime: new Date(slot.endTime)
        }))
      });
      
      await mentorship.save();
      await mentorship.populate('mentor', 'name avatar currentCompany');
      
      // Real-time notification about new slots
      io.emit('new-mentorship-slots', { mentorship });
      
      res.status(201).json({ message: 'Mentorship slots created', mentorship });
    } catch (error) {
      console.error('Create mentorship error:', error);
      res.status(500).json({ error: 'Failed to create mentorship slots' });
    }
  });

  // Book mentorship slot
  router.post('/:id/book', authenticateToken, requireRole(['student']), async (req, res) => {
    try {
      const { slotIndex = 0 } = req.body;
      const mentorship = await Mentorship.findById(req.params.id);
      
      if (!mentorship) {
        return res.status(404).json({ error: 'Mentorship not found' });
      }
      
      await mentorship.bookSlot(req.user._id, slotIndex);
      await mentorship.populate('mentor', 'name avatar');
      
      // Award AIS points to both mentor and mentee
      await req.user.addAISPoints(15, 'Mentorship booking');
      
      // Real-time notifications
      io.to(`user:${mentorship.mentor._id}`).emit('mentorship-booked', {
        mentorship,
        mentee: req.user.name
      });
      
      io.to(`user:${req.user._id}`).emit('mentorship-confirmed', {
        mentorship
      });
      
      res.json({ message: 'Mentorship booked successfully', mentorship });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get user's mentorships
  router.get('/my', authenticateToken, async (req, res) => {
    try {
      const { role } = req.query;
      let query = {};
      
      if (role === 'mentor' || req.user.role === 'alumni') {
        query.mentor = req.user._id;
      } else {
        query.mentee = req.user._id;
      }
      
      const mentorships = await Mentorship.find(query)
        .populate('mentor', 'name avatar currentCompany')
        .populate('mentee', 'name avatar')
        .sort({ scheduledAt: -1 });
      
      res.json({ mentorships });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get mentorships' });
    }
  });

  // Complete mentorship with feedback
  router.post('/:id/complete', authenticateToken, async (req, res) => {
    try {
      const { rating, feedback } = req.body;
      const mentorship = await Mentorship.findById(req.params.id);
      
      if (!mentorship) {
        return res.status(404).json({ error: 'Mentorship not found' });
      }
      
      // Check if user is participant
      const isMentor = mentorship.mentor.toString() === req.user._id.toString();
      const isMentee = mentorship.mentee?.toString() === req.user._id.toString();
      
      if (!isMentor && !isMentee) {
        return res.status(403).json({ error: 'Not authorized' });
      }
      
      // Update feedback
      if (isMentor) {
        mentorship.mentorRating = rating;
        mentorship.mentorFeedback = feedback;
      } else {
        mentorship.menteeRating = rating;
        mentorship.menteeFeedback = feedback;
      }
      
      // Complete if both have provided feedback
      if (mentorship.mentorRating && mentorship.menteeRating) {
        await mentorship.complete(mentorship.mentorRating, mentorship.menteeRating, {
          mentor: mentorship.mentorFeedback,
          mentee: mentorship.menteeFeedback
        });
        
        // Award completion points
        await req.user.addAISPoints(25, 'Mentorship completion');
      } else {
        await mentorship.save();
      }
      
      res.json({ message: 'Feedback submitted', mentorship });
    } catch (error) {
      res.status(500).json({ error: 'Failed to complete mentorship' });
    }
  });

  return router;
}
