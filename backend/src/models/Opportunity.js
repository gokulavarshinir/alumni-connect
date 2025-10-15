import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['job', 'internship', 'project', 'collaboration', 'volunteer'], required: true },
  
  // Company/Organization
  company: { type: String, required: true },
  companyLogo: String,
  location: String,
  isRemote: { type: Boolean, default: false },
  
  // Job details
  salaryRange: {
    min: Number,
    max: Number,
    currency: { type: String, default: 'USD' }
  },
  experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'executive'] },
  employmentType: { type: String, enum: ['full-time', 'part-time', 'contract', 'freelance'] },
  
  // Requirements
  skills: [String],
  requirements: [String],
  qualifications: [String],
  
  // Application
  applicationDeadline: Date,
  applicationUrl: String,
  contactEmail: String,
  
  // Posting details
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Verification system
  isVerified: { type: Boolean, default: false },
  verificationProof: String, // Document/proof URL
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  verifiedAt: Date,
  
  // Status
  status: { type: String, enum: ['draft', 'active', 'closed', 'expired'], default: 'draft' },
  
  // Engagement
  views: { type: Number, default: 0 },
  applications: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    appliedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['applied', 'reviewed', 'shortlisted', 'rejected', 'hired'], default: 'applied' }
  }],
  
  // Tags and categories
  tags: [String],
  category: String,
  
  // Gamification
  aisPointsForPosting: { type: Number, default: 10 },
  aisPointsForApplication: { type: Number, default: 5 }
}, { 
  timestamps: true 
});

opportunitySchema.index({ type: 1, status: 1, createdAt: -1 });
opportunitySchema.index({ postedBy: 1, status: 1 });
opportunitySchema.index({ skills: 1, experienceLevel: 1 });

// Auto-expire opportunities
opportunitySchema.pre('save', function(next) {
  if (this.applicationDeadline && this.applicationDeadline < new Date() && this.status === 'active') {
    this.status = 'expired';
  }
  next();
});

opportunitySchema.methods.addApplication = function(userId) {
  if (this.status !== 'active') {
    throw new Error('Opportunity is not active');
  }
  if (this.applications.some(app => app.user.toString() === userId.toString())) {
    throw new Error('User already applied');
  }
  
  this.applications.push({ user: userId });
  return this.save();
};

opportunitySchema.methods.verify = function(verifierId, proofUrl) {
  this.isVerified = true;
  this.verifiedBy = verifierId;
  this.verifiedAt = new Date();
  this.verificationProof = proofUrl;
  return this.save();
};

export default mongoose.model('Opportunity', opportunitySchema);
