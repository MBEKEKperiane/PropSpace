const jwt = require('jsonwebtoken');
const { asyncHandler, ApiError } = require('../utils/asyncHandler');
const userRepository = require('../repositories/userRepository');
const User = require('../models/User');

function signToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    throw new ApiError(400, 'Username, email and password are all required');
  }
  if (password.length < 6) {
    throw new ApiError(400, 'Password must be at least 6 characters');
  }

  const [existingEmail, existingUsername] = await Promise.all([
    userRepository.findByEmail(email),
    userRepository.findByUsername(username),
  ]);
  if (existingEmail) throw new ApiError(400, 'That email is already registered');
  if (existingUsername) throw new ApiError(400, 'That username is already taken');

  const passwordHash = await User.hashPassword(password);
  const user = await userRepository.create({ username, email, passwordHash });

  const token = signToken(user._id);
  res.status(201).json({ token, user });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required');
  }

  const user = await userRepository.findByEmail(email);
  if (!user) throw new ApiError(401, 'Invalid email or password');

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new ApiError(401, 'Invalid email or password');

  const token = signToken(user._id);
  // re-fetch without the hash for a clean response payload
  const safeUser = await userRepository.findById(user._id);
  res.status(200).json({ token, user: safeUser });
});

// GET /api/auth/me
const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({ user: req.user });
});

module.exports = { register, login, getCurrentUser };
