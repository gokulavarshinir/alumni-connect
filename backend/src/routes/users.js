import { Router } from 'express';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';

export default function usersRoutes({ io, redis }) {
  const router = Router();

  // Get all users (with pagination and filters)
  router.get('/', authenticateToken, async (req, res) => {
    try {
      const { page = 1, limit = 20, role, department, search } = req.query;
      const query = {};
      
      if (role) query.role = role;
      if (department) query.department = department;
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { currentCompany: { $regex: search, $options: 'i' } },
          { skills: { $in: [new RegExp(search, 'i')] } }
        ];
      }
      
      const users = await User.find(query)
        .select('-password')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ aisScore: -1, lastActive: -1 });
      
      const total = await User.countDocuments(query);
      
      res.json({
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ error: 'Failed to get users' });
    }
  });

  // Get user by ID
  router.get('/:id', authenticateToken, async (req, res) => {
    try {
      const user = await User.findById(req.params.id).select('-password');
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json({ user });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get user' });
    }
  });

  // Get leaderboard
  router.get('/leaderboard/ais', authenticateToken, async (req, res) => {
    try {
      const { limit = 10 } = req.query;
      const leaderboard = await User.find()
        .select('name avatar aisScore level badges role')
        .sort({ aisScore: -1 })
        .limit(parseInt(limit));
      
      res.json({ leaderboard });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get leaderboard' });
    }
  });

  // Award AIS points (admin function)
  router.post('/:id/ais-points', authenticateToken, async (req, res) => {
    try {
      const { points, reason } = req.body;
      const user = await User.findById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      await user.addAISPoints(points, reason);
      
      // Real-time notification
      io.to(`user:${user._id}`).emit('ais-points-awarded', {
        points,
        reason,
        newScore: user.aisScore,
        level: user.level
      });
      
      res.json({ message: 'AIS points awarded', user });
    } catch (error) {
      res.status(500).json({ error: 'Failed to award points' });
    }
  });

  return router;
}
