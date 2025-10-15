import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Content
  content: { type: String, required: true },
  type: { type: String, enum: ['text', 'image', 'file', 'system'], default: 'text' },
  
  // Encryption (placeholder for E2E)
  encrypted: { type: Boolean, default: false },
  encryptionKey: String,
  
  // Status
  status: { type: String, enum: ['sent', 'delivered', 'read'], default: 'sent' },
  readAt: Date,
  
  // Moderation
  isSpam: { type: Boolean, default: false },
  moderationScore: { type: Number, default: 0 },
  flaggedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  
  // Thread
  threadId: String,
  replyTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' }
}, { 
  timestamps: true 
});

messageSchema.index({ sender: 1, recipient: 1, createdAt: -1 });
messageSchema.index({ threadId: 1, createdAt: 1 });

messageSchema.methods.markAsRead = function() {
  this.status = 'read';
  this.readAt = new Date();
  return this.save();
};

export default mongoose.model('Message', messageSchema);
