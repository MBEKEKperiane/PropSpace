const { asyncHandler, ApiError } = require('../utils/asyncHandler');
const propertyRepository = require('../repositories/propertyRepository');
const { PROPERTY_TYPES, LISTING_PURPOSES } = require('../models/Property');

function validatePropertyPayload(body, { partial = false } = {}) {
  const { title, description, price, location, propertyType, purpose } = body;

  if (!partial || title !== undefined) {
    if (!title || title.trim().length < 3) {
      throw new ApiError(400, 'Title must be at least 3 characters');
    }
  }
  if (!partial || description !== undefined) {
    if (!description || description.trim().length < 10) {
      throw new ApiError(400, 'Description must be at least 10 characters');
    }
  }
  if (!partial || price !== undefined) {
    if (price === undefined || Number(price) < 0 || Number.isNaN(Number(price))) {
      throw new ApiError(400, 'Price must be a valid non-negative number');
    }
  }
  if (!partial || propertyType !== undefined) {
    if (!PROPERTY_TYPES.includes(propertyType)) {
      throw new ApiError(400, `Property type must be one of: ${PROPERTY_TYPES.join(', ')}`);
    }
  }
  if (!partial || purpose !== undefined) {
    if (purpose && !LISTING_PURPOSES.includes(purpose)) {
      throw new ApiError(400, `Purpose must be one of: ${LISTING_PURPOSES.join(', ')}`);
    }
  }
  if (!partial || location !== undefined) {
    if (!location || !location.city || !location.country) {
      throw new ApiError(400, 'Location must include city and country');
    }
  }
}

// GET /api/properties  (public feed, with optional ?city=&minPrice=&maxPrice=&propertyType=&purpose=)
const getPublicFeed = asyncHandler(async (req, res) => {
  const { city, minPrice, maxPrice, propertyType, purpose } = req.query;
  const properties = await propertyRepository.findPublicFeed({
    city,
    minPrice,
    maxPrice,
    propertyType,
    purpose,
  });
  res.status(200).json({ properties });
});

// GET /api/properties/mine  (private feed - only the logged-in user's listings)
const getMyListings = asyncHandler(async (req, res) => {
  const properties = await propertyRepository.findByOwner(req.user._id);
  res.status(200).json({ properties });
});

// GET /api/properties/:id
const getPropertyById = asyncHandler(async (req, res) => {
  const property = await propertyRepository.findById(req.params.id);
  if (!property) throw new ApiError(404, 'Property not found');
  res.status(200).json({ property });
});

// POST /api/properties
const createProperty = asyncHandler(async (req, res) => {
  validatePropertyPayload(req.body);

  const property = await propertyRepository.create({
    ...req.body,
    owner: req.user._id,
  });
  res.status(201).json({ property });
});

// PUT /api/properties/:id
const updateProperty = asyncHandler(async (req, res) => {
  const property = await propertyRepository.findById(req.params.id);
  if (!property) throw new ApiError(404, 'Property not found');

  // Server-side ownership check - never trust the client
  if (property.owner._id.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You do not have permission to modify this listing');
  }

  validatePropertyPayload(req.body, { partial: true });

  const updated = await propertyRepository.updateById(req.params.id, req.body);
  res.status(200).json({ property: updated });
});

// DELETE /api/properties/:id
const deleteProperty = asyncHandler(async (req, res) => {
  const property = await propertyRepository.findById(req.params.id);
  if (!property) throw new ApiError(404, 'Property not found');

  if (property.owner._id.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You do not have permission to delete this listing');
  }

  await propertyRepository.deleteById(req.params.id);
  res.status(200).json({ message: 'Listing deleted successfully' });
});

module.exports = {
  getPublicFeed,
  getMyListings,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
};
