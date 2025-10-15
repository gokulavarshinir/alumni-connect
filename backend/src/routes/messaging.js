import { Router } from 'express';
import Message from '../models/Message.js';
import { authenticateToken } from '../middleware/auth.js';
import { v4 as uuidv4 } from 'uuid';

export default function messagingRoutes({ io, redis }) {
  const router = Router();

  // Get conversations for user
  router.get('/conversations', authenticateToken, async (req, res) => {
    try {
      const userId = req.user._id;
      
      // Get unique conversations
      const conversations = await Message.aggregate([
        {
          $match: {
            $or: [{ sender: userId }, { recipient: userId }]
          }
        },
        {
          $sort: { createdAt: -1 }
        },
        {
          $group: {
            _id: {
              $cond: [
                { $eq: ['$sender', userId] },
                '$recipient',
                '$sender'
              ]
            },
            lastMessage: { $first: '$$ROOT' },
            unreadCount: {
              $sum: {
                $cond: [
                  {
                    $and: [
                      { $eq: ['$recipient', userId] },
                      { $ne: ['$status', 'read'] }
                    ]
                  },
                  1,
                  0
                ]
              }
            }
          }
        },
        {
          $lookup: {
            from: 'users',
            localField: '_id',
            foreignField: '_id',
            as: 'otherUser'
          }
        },
        {
          $unwind: '$otherUser'
        },
        {
          $project: {
            otherUser: {
              _id: 1,
              name: 1,
              avatar: 1,
              lastActive: 1
            },
            lastMessage: 1,
            unreadCount: 1
          }
        },
        {
          $sort: { 'lastMessage.createdAt': -1 }
        }
      ]);
      
      res.json({ conversations });
    } catch (error) {
      console.error('Get conversations error:', error);
      res.status(500).json({ error: 'Failed to get conversations' });
    }
  });

  // Get messages between two users
  router.get('/:otherUserId', authenticateToken, async (req, res) => {
    try {
      const { page = 1, limit = 50 } = req.query;
      const userId = req.user._id;
      const otherUserId = req.params.otherUserId;
      
      const messages = await Message.find({
        $or: [
          { sender: userId, recipient: otherUserId },
          { sender: otherUserId, recipient: userId }
        ]
      })
        .populate('sender', 'name avatar')
        .populate('recipient', 'name avatar')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });
      
      // Mark messages as read
      await Message.updateMany(
        {
          sender: otherUserId,
          recipient: userId,
          status: { $ne: 'read' }
        },
        {
          status: 'read',
          readAt: new Date()
        }
      );
      
      res.json({ messages: messages.reverse() });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get messages' });
    }
  });

  // Send message
  router.post('/send', authenticateToken, async (req, res) => {
    try {
      const { recipientId, content, type = 'text' } = req.body;
      
      if (!recipientId || !content) {
        return res.status(400).json({ error: 'Recipient and content required' });
      }
      
      // Simple spam detection (placeholder for AI)
      const spamScore = content.toLowerCase().includes('spam') ? 0.8 : 0.1;
      
      const message = new Message({
        sender: req.user._id,
        recipient: recipientId,
        content,
        type,
        threadId: uuidv4(),
        moderationScore: spamScore,
        isSpam: spamScore > 0.7
      });
      
      await message.save();
      await message.populate('sender', 'name avatar');
      await message.populate('recipient', 'name avatar');
      
      // Real-time delivery
      io.to(`user:${recipientId}`).emit('new-message', { message });
      
      // Award AIS points for engagement
      if (!message.isSpam) {
        await req.user.addAISPoints(2, 'Message sent');
      }
      
      res.status(201).json({ message: 'Message sent', message });
    } catch (error) {
      console.error('Send message error:', error);
      res.status(500).json({ error: 'Failed to send message' });
    }
  });

  // Flag message as spam
  router.post('/:messageId/flag', authenticateToken, async (req, res) => {
    try {
      const message = await Message.findById(req.params.messageId);
      if (!message) {
        return res.status(404).json({ error: 'Message not found' });
      }
      
      if (!message.flaggedBy.includes(req.user._id)) {
        message.flaggedBy.push(req.user._id);
        message.moderationScore += 0.2;
        
        if (message.moderationScore > 0.7) {
          message.isSpam = true;
        }
        
        await message.save();
      }
      
      res.json({ message: 'Message flagged' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to flag message' });
    }
  });

  return router;
}
