import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Event from '../models/Event.js';
import Mentorship from '../models/Mentorship.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export function setupWebSocketHandlers(io, redis) {
  // Authentication middleware for Socket.IO
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];
      
      if (!token) {
        return next(new Error('Authentication required'));
      }
      
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(decoded.userId);
      
      if (!user) {
        return next(new Error('Invalid token'));
      }
      
      socket.userId = user._id.toString();
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication failed'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User ${socket.user.name} connected`);
    
    // Join user-specific room
    socket.join(`user:${socket.userId}`);
    
    // Update user's online status
    socket.user.lastActive = new Date();
    socket.user.save();
    
    // Broadcast user online status
    socket.broadcast.emit('user-online', {
      userId: socket.userId,
      name: socket.user.name
    });

    // Handle real-time messaging
    socket.on('join-conversation', (otherUserId) => {
      const roomId = [socket.userId, otherUserId].sort().join('-');
      socket.join(roomId);
    });

    socket.on('send-message', async (data) => {
      try {
        const { recipientId, content, type = 'text' } = data;
        const roomId = [socket.userId, recipientId].sort().join('-');
        
        // Emit to conversation room
        io.to(roomId).emit('message-received', {
          sender: socket.userId,
          recipient: recipientId,
          content,
          type,
          timestamp: new Date()
        });
        
        // Send notification to recipient
        io.to(`user:${recipientId}`).emit('notification', {
          type: 'message',
          title: 'New message',
          body: `${socket.user.name}: ${content.substring(0, 50)}...`,
          from: socket.userId
        });
      } catch (error) {
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Handle typing indicators
    socket.on('typing-start', (recipientId) => {
      io.to(`user:${recipientId}`).emit('user-typing', {
        userId: socket.userId,
        name: socket.user.name
      });
    });

    socket.on('typing-stop', (recipientId) => {
      io.to(`user:${recipientId}`).emit('user-stopped-typing', {
        userId: socket.userId
      });
    });

    // Handle mentorship notifications
    socket.on('mentorship-reminder', (mentorshipId) => {
      // Send reminder 5 minutes before session
      setTimeout(() => {
        socket.emit('notification', {
          type: 'mentorship-reminder',
          title: 'Mentorship Session Starting Soon',
          body: 'Your mentorship session starts in 5 minutes',
          mentorshipId
        });
      }, 5 * 60 * 1000); // 5 minutes
    });

    // Handle flash mentorship countdown
    socket.on('join-mentorship-room', (mentorshipId) => {
      socket.join(`mentorship:${mentorshipId}`);
    });

    // Handle AIS point celebrations
    socket.on('celebrate-achievement', (achievement) => {
      socket.emit('achievement-celebration', {
        type: achievement.type,
        points: achievement.points,
        badge: achievement.badge,
        animation: 'confetti'
      });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`User ${socket.user.name} disconnected`);
      
      // Update last active time
      socket.user.lastActive = new Date();
      socket.user.save();
      
      // Broadcast user offline status
      socket.broadcast.emit('user-offline', {
        userId: socket.userId,
        name: socket.user.name
      });
    });

    // Send welcome message with user info
    socket.emit('server:welcome', {
      message: 'Connected to Alumni Connect real-time server',
      user: {
        id: socket.userId,
        name: socket.user.name,
        aisScore: socket.user.aisScore,
        level: socket.user.level
      }
    });
  });

  // Periodic cleanup of expired sessions
  setInterval(async () => {
    try {
      // Archive old events
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      await Event.updateMany(
        { endTime: { $lt: thirtyDaysAgo }, isArchived: false },
        { isArchived: true }
      );
      
      // Expire old mentorship slots
      await Mentorship.updateMany(
        { scheduledAt: { $lt: new Date() }, status: 'available' },
        { status: 'expired' }
      );
    } catch (error) {
      console.error('Cleanup error:', error);
    }
  }, 60 * 60 * 1000); // Run every hour
}
