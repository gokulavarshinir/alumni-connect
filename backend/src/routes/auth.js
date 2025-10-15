import { Router } from 'express';
import User from '../models/User.js';
import { generateToken, authenticateToken } from '../middleware/auth.js';

const router = Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, role, graduationYear, department } = req.body;
    
    // Validate required fields
    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }
    
    // Create new user with proper initialization
    const user = new User({
      email: email.toLowerCase().trim(),
      password, // Will be hashed by pre-save hook
      name: name.trim(),
      role: role || 'student',
      profile: {
        department: department?.trim(),
        graduationYear: graduationYear ? parseInt(graduationYear) : undefined
      },
      aisScore: 0,
      level: 1,
      badges: [],
      verificationLevel: 'email'
    });
    
    await user.save();
    console.log('New user registered:', { id: user._id, email: user.email, name: user.name });
    
    // Generate token
    const token = generateToken(user._id);
    
    // Return clean user data
    const userData = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      profile: user.profile,
      aisScore: user.aisScore,
      level: user.level,
      badges: user.badges,
      verificationLevel: user.verificationLevel,
      createdAt: user.createdAt
    };
    
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: userData
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Check password
    const isValidPassword = await user.comparePassword(password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Update last active
    user.lastActive = new Date();
    await user.save();
    
    console.log('User logged in:', { id: user._id, email: user.email, name: user.name });
    
    // Generate token
    const token = generateToken(user._id);
    
    // Return clean user data
    const userData = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      profile: user.profile,
      aisScore: user.aisScore,
      level: user.level,
      badges: user.badges,
      verificationLevel: user.verificationLevel,
      lastActive: user.lastActive,
      createdAt: user.createdAt
    };
    
    res.json({
      message: 'Login successful',
      token,
      user: userData
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get current user profile
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = req.user;
    
    // Return clean user data
    const userData = {
      _id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
      profile: user.profile,
      aisScore: user.aisScore,
      level: user.level,
      badges: user.badges,
      verificationLevel: user.verificationLevel,
      lastActive: user.lastActive,
      createdAt: user.createdAt
    };
    
    res.json({
      user: userData
    });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update profile
router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const updates = req.body;
    const allowedUpdates = ['name', 'bio', 'currentCompany', 'currentPosition', 'location', 'skills', 'avatar'];
    
    // Filter allowed updates
    const filteredUpdates = {};
    allowedUpdates.forEach(field => {
      if (updates[field] !== undefined) {
        filteredUpdates[field] = updates[field];
      }
    });
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      filteredUpdates,
      { new: true, runValidators: true }
    );
    
    res.json({ message: 'Profile updated', user });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Profile update failed' });
  }
});

// Logout (client-side token removal, server-side could blacklist token)
router.post('/logout', authenticateToken, (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

export default router;
