import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = 4001;
const JWT_SECRET = 'simple-jwt-secret-key';

// Middleware
app.use(cors({
  origin: ['http://localhost:5177', 'http://localhost:5176', 'http://localhost:5175', 'http://localhost:5174', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// Simple User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['student', 'alumni'], default: 'student' },
  aisScore: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  badges: [String],
  createdAt: { type: Date, default: Date.now }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/alumni_connect_simple', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((error) => {
  console.log('MongoDB connection error:', error);
  // Continue without MongoDB for demo
});

// Generate JWT token
function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

// Auth middleware
async function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    
    console.log('Auth middleware - token check:', token ? 'token exists' : 'no token');
    
    if (!token) {
      console.log('No token provided');
      return res.status(401).json({ error: 'Access token required' });
    }
    
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('Token decoded, userId:', decoded.userId);
    
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      console.log('User not found for token');
      return res.status(401).json({ error: 'Invalid token' });
    }
    
    console.log('User authenticated:', user.name);
    req.user = user;
    next();
  } catch (error) {
    console.log('Token verification failed:', error.message);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Simple server is running!' });
});

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, role } = req.body;
    
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    // Create user
    const user = new User({
      email: email.toLowerCase(),
      password,
      name,
      role: role || 'student',
      aisScore: Math.floor(Math.random() * 100), // Random AIS score for demo
      level: Math.floor(Math.random() * 5) + 1,  // Random level 1-5
      badges: ['Welcome Badge']
    });
    
    await user.save();
    
    const token = generateToken(user._id);
    
    res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        aisScore: user.aisScore,
        level: user.level,
        badges: user.badges
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const isValid = await user.comparePassword(password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = generateToken(user._id);
    
    res.json({
      message: 'Login successful',
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        aisScore: user.aisScore,
        level: user.level,
        badges: user.badges
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get user profile
app.get('/api/auth/me', authenticateToken, (req, res) => {
  console.log('GET /api/auth/me called for user:', req.user.name);
  res.json({
    user: {
      _id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      role: req.user.role,
      aisScore: req.user.aisScore,
      level: req.user.level,
      badges: req.user.badges
    }
  });
});

// Simple events endpoint
app.get('/api/events', (req, res) => {
  res.json({
    events: [
      {
        _id: '1',
        title: 'Tech Career Fair',
        description: 'Connect with top companies',
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      },
      {
        _id: '2',
        title: 'Alumni Networking',
        description: 'Meet fellow alumni',
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 14 days from now
      }
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Simple backend server running on http://localhost:${PORT}`);
  console.log('API endpoints:');
  console.log('- GET  /api/health');
  console.log('- POST /api/auth/register');
  console.log('- POST /api/auth/login');
  console.log('- GET  /api/auth/me');
  console.log('- GET  /api/events');
});

export default app;
