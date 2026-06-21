const User = require('../models/User');

const userRepository = {
  findByEmail: (email) => User.findOne({ email: email.toLowerCase() }).select('+passwordHash'),
  findByUsername: (username) => User.findOne({ username }),
  findById: (id) => User.findById(id),
  findByIdWithPassword: (id) => User.findById(id).select('+passwordHash'),
  create: (data) => User.create(data),
  updateById: (id, updates) =>
    User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }),
};

module.exports = userRepository;
