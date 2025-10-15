import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  name: { type: String, required: true },
  role: { type: String, enum: ['student', 'alumni'], required: true },
  
  // Profile info
  avatar: String,
  bio: String,
  graduationYear: Number,
  department: String,
  currentCompany: String,
  currentPosition: String,
  location: String,
  skills: [String],
  
  // Verification system
  isVerified: { type: Boolean, default: false },
  verificationLevel: { type: String, enum: ['none', 'email', 'document', 'blockchain'], default: 'none' },
  verificationDocuments: [String],
  trustScore: { type: Number, default: 0, min: 0, max: 100 },
  
  // Gamification
  aisScore: { type: Number, default: 0 },
  badges: [{ 
    name: String, 
    icon: String, 
    earnedAt: { type: Date, default: Date.now } 
  }],
  level: { type: Number, default: 1 },
  
  // Activity tracking
  lastActive: { type: Date, default: Date.now },
  joinedAt: { type: Date, default: Date.now },
  
  // Settings
  notifications: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    mentorship: { type: Boolean, default: true }
  }
}, { 
  timestamps: true,
  toJSON: { 
    transform: (doc, ret) => {
      delete ret.password;
      return ret;
    }
  }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

userSchema.methods.addAISPoints = function(points, reason) {
  this.aisScore += points;
  // Level up logic
  const newLevel = Math.floor(this.aisScore / 100) + 1;
  if (newLevel > this.level) {
    this.level = newLevel;
    this.badges.push({
      name: `Level ${newLevel}`,
      icon: '🏆',
      earnedAt: new Date()
    });
  }
  return this.save();
};

export default mongoose.model('User', userSchema);
