import { Router } from 'express';
import Opportunity from '../models/Opportunity.js';
import { authenticateToken, requireRole, requireVerification } from '../middleware/auth.js';

export default function opportunitiesRoutes({ io, redis }) {
  const router = Router();

  // Get all opportunities
  router.get('/', async (req, res) => {
    try {
      const { page = 1, limit = 20, type, verified, skills, location } = req.query;
      const query = { status: 'active' };
      
      if (type) query.type = type;
      if (verified === 'true') query.isVerified = true;
      if (skills) query.skills = { $in: skills.split(',') };
      if (location) query.location = { $regex: location, $options: 'i' };
      
      const opportunities = await Opportunity.find(query)
        .populate('postedBy', 'name avatar isVerified')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ isVerified: -1, createdAt: -1 });
      
      const total = await Opportunity.countDocuments(query);
      
      res.json({
        opportunities,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get opportunities' });
    }
  });

  // Create opportunity (verified alumni only)
  router.post('/', authenticateToken, requireRole(['alumni']), requireVerification('document'), async (req, res) => {
    try {
      const opportunityData = {
        ...req.body,
        postedBy: req.user._id
      };
      
      const opportunity = new Opportunity(opportunityData);
      await opportunity.save();
      await opportunity.populate('postedBy', 'name avatar');
      
      // Award AIS points for posting
      await req.user.addAISPoints(opportunity.aisPointsForPosting, 'Opportunity posting');
      
      // Real-time notification
      io.emit('new-opportunity', { opportunity });
      
      res.status(201).json({ message: 'Opportunity posted', opportunity });
    } catch (error) {
      console.error('Create opportunity error:', error);
      res.status(500).json({ error: 'Failed to create opportunity' });
    }
  });

  // Get opportunity by ID
  router.get('/:id', async (req, res) => {
    try {
      const opportunity = await Opportunity.findById(req.params.id)
        .populate('postedBy', 'name avatar currentCompany isVerified')
        .populate('applications.user', 'name avatar');
      
      if (!opportunity) {
        return res.status(404).json({ error: 'Opportunity not found' });
      }
      
      // Increment view count
      opportunity.views += 1;
      await opportunity.save();
      
      res.json({ opportunity });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get opportunity' });
    }
  });

  // Apply to opportunity
  router.post('/:id/apply', authenticateToken, async (req, res) => {
    try {
      const opportunity = await Opportunity.findById(req.params.id);
      if (!opportunity) {
        return res.status(404).json({ error: 'Opportunity not found' });
      }
      
      await opportunity.addApplication(req.user._id);
      
      // Award AIS points
      await req.user.addAISPoints(opportunity.aisPointsForApplication, 'Opportunity application');
      
      // Real-time notification to poster
      io.to(`user:${opportunity.postedBy}`).emit('new-application', {
        opportunity: opportunity._id,
        applicant: req.user.name
      });
      
      res.json({ message: 'Application submitted successfully' });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // Verify opportunity (admin/trusted alumni)
  router.post('/:id/verify', authenticateToken, requireVerification('blockchain'), async (req, res) => {
    try {
      const { proofUrl } = req.body;
      const opportunity = await Opportunity.findById(req.params.id);
      
      if (!opportunity) {
        return res.status(404).json({ error: 'Opportunity not found' });
      }
      
      await opportunity.verify(req.user._id, proofUrl);
      
      // Notify poster
      io.to(`user:${opportunity.postedBy}`).emit('opportunity-verified', {
        opportunity: opportunity._id
      });
      
      res.json({ message: 'Opportunity verified', opportunity });
    } catch (error) {
      res.status(500).json({ error: 'Failed to verify opportunity' });
    }
  });

  // Get user's posted opportunities
  router.get('/my/posted', authenticateToken, async (req, res) => {
    try {
      const opportunities = await Opportunity.find({ postedBy: req.user._id })
        .populate('applications.user', 'name avatar')
        .sort({ createdAt: -1 });
      
      res.json({ opportunities });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get posted opportunities' });
    }
  });

  // Get user's applications
  router.get('/my/applications', authenticateToken, async (req, res) => {
    try {
      const opportunities = await Opportunity.find({
        'applications.user': req.user._id
      })
        .populate('postedBy', 'name avatar currentCompany')
        .sort({ 'applications.appliedAt': -1 });
      
      // Filter to show only user's application status
      const applications = opportunities.map(opp => {
        const userApp = opp.applications.find(app => 
          app.user.toString() === req.user._id.toString()
        );
        return {
          opportunity: opp,
          application: userApp
        };
      });
      
      res.json({ applications });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get applications' });
    }
  });

  return router;
}
