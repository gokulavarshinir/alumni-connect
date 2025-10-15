import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['webinar', 'networking', 'workshop', 'career-fair', 'social'], required: true },
  
  // Scheduling
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  timezone: { type: String, default: 'UTC' },
  
  // Location/Access
  isVirtual: { type: Boolean, default: true },
  meetingLink: String,
  venue: String,
  address: String,
  
  // Organization
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  maxAttendees: { type: Number, default: 100 },
  registrationDeadline: Date,
  
  // Attendees
  attendees: [{ 
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    registeredAt: { type: Date, default: Date.now },
    attended: { type: Boolean, default: false }
  }],
  
  // Content
  tags: [String],
  image: String,
  materials: [{ name: String, url: String }],
  
  // Status
  status: { type: String, enum: ['draft', 'published', 'ongoing', 'completed', 'cancelled', 'archived'], default: 'draft' },
  isArchived: { type: Boolean, default: false },
  
  // Engagement
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now }
  }]
}, { 
  timestamps: true 
});

// Auto-archive past events
eventSchema.pre('save', function(next) {
  if (this.endTime < new Date() && this.status !== 'archived') {
    this.status = 'completed';
    // Archive after 30 days
    if (this.endTime < new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) {
      this.isArchived = true;
    }
  }
  next();
});

eventSchema.methods.addAttendee = function(userId) {
  if (this.attendees.length >= this.maxAttendees) {
    throw new Error('Event is full');
  }
  if (this.attendees.some(a => a.user.toString() === userId.toString())) {
    throw new Error('User already registered');
  }
  this.attendees.push({ user: userId });
  return this.save();
};

export default mongoose.model('Event', eventSchema);
