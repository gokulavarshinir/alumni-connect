import mongoose from 'mongoose';

const mentorshipSchema = new mongoose.Schema({
  mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mentee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  // Flash mentorship details
  type: { type: String, enum: ['flash', 'regular', 'group'], default: 'flash' },
  duration: { type: Number, default: 15 }, // minutes
  
  // Scheduling
  scheduledAt: Date,
  startTime: Date,
  endTime: Date,
  timezone: { type: String, default: 'UTC' },
  
  // Meeting details
  meetingLink: String,
  topic: String,
  description: String,
  
  // Status
  status: { type: String, enum: ['available', 'booked', 'ongoing', 'completed', 'cancelled', 'expired'], default: 'available' },
  
  // Booking system
  isFirstComeFirstServed: { type: Boolean, default: true },
  maxBookings: { type: Number, default: 1 },
  bookingDeadline: Date,
  
  // Feedback
  mentorRating: { type: Number, min: 1, max: 5 },
  menteeRating: { type: Number, min: 1, max: 5 },
  mentorFeedback: String,
  menteeFeedback: String,
  
  // Gamification
  aisPointsAwarded: { type: Number, default: 0 },
  
  // Availability slots for flash mentorship
  availableSlots: [{
    startTime: Date,
    endTime: Date,
    isBooked: { type: Boolean, default: false },
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }]
}, { 
  timestamps: true 
});

mentorshipSchema.index({ mentor: 1, status: 1, scheduledAt: 1 });
mentorshipSchema.index({ mentee: 1, status: 1 });

// Auto-expire past slots
mentorshipSchema.pre('save', function(next) {
  const now = new Date();
  if (this.scheduledAt && this.scheduledAt < now && this.status === 'available') {
    this.status = 'expired';
  }
  next();
});

mentorshipSchema.methods.bookSlot = function(menteeId, slotIndex) {
  if (this.status !== 'available') {
    throw new Error('Mentorship slot not available');
  }
  if (this.availableSlots[slotIndex]?.isBooked) {
    throw new Error('Slot already booked');
  }
  
  this.mentee = menteeId;
  this.status = 'booked';
  if (this.availableSlots[slotIndex]) {
    this.availableSlots[slotIndex].isBooked = true;
    this.availableSlots[slotIndex].bookedBy = menteeId;
    this.scheduledAt = this.availableSlots[slotIndex].startTime;
  }
  
  return this.save();
};

mentorshipSchema.methods.complete = function(mentorRating, menteeRating, feedback = {}) {
  this.status = 'completed';
  this.endTime = new Date();
  if (mentorRating) this.mentorRating = mentorRating;
  if (menteeRating) this.menteeRating = menteeRating;
  if (feedback.mentor) this.mentorFeedback = feedback.mentor;
  if (feedback.mentee) this.menteeFeedback = feedback.mentee;
  
  // Award AIS points
  this.aisPointsAwarded = 25; // Base points for completed mentorship
  
  return this.save();
};

export default mongoose.model('Mentorship', mentorshipSchema);
