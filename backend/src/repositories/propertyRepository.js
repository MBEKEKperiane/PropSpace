const Property = require('../models/Property');

const propertyRepository = {
  create: (data) => Property.create(data),

  findById: (id) => Property.findById(id).populate('owner', 'username profileName avatarUrl'),

  findByOwner: (ownerId) =>
    Property.find({ owner: ownerId }).sort({ createdAt: -1 }),

  /**
   * Public feed with optional filters: city (partial match) and price range.
   */
  findPublicFeed: ({ city, minPrice, maxPrice, propertyType, purpose }) => {
    const query = {};

    if (city) {
      query['location.city'] = { $regex: city, $options: 'i' };
    }
    if (propertyType) {
      query.propertyType = propertyType;
    }
    if (purpose) {
      query.purpose = purpose;
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    return Property.find(query)
      .populate('owner', 'username profileName avatarUrl')
      .sort({ createdAt: -1 });
  },

  updateById: (id, updates) =>
    Property.findByIdAndUpdate(id, updates, { new: true, runValidators: true }),

  deleteById: (id) => Property.findByIdAndDelete(id),
};

module.exports = propertyRepository;
