const { asyncHandler, ApiError } = require('../utils/asyncHandler');
const userRepository = require('../repositories/userRepository');
const User = require('../models/User');

// PATCH /api/users/me
const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['profileName', 'phone', 'avatarUrl'];
  const updates = {};

  for (const field of allowedFields) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'No valid profile fields were provided');
  }

  const updatedUser = await userRepository.updateById(req.user._id, updates);
  res.status(200).json({ user: updatedUser });
});

// PATCH /api/users/me/password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current password and new password are both required');
  }
  if (newPassword.length < 6) {
    throw new ApiError(400, 'New password must be at least 6 characters');
  }

  const userWithHash = await userRepository.findByIdWithPassword(req.user._id);
  const isMatch = await userWithHash.comparePassword(currentPassword);
  if (!isMatch) throw new ApiError(401, 'Current password is incorrect');

  userWithHash.passwordHash = await User.hashPassword(newPassword);
  await userWithHash.save();

  res.status(200).json({ message: 'Password updated successfully' });
});

module.exports = { updateProfile, changePassword };
