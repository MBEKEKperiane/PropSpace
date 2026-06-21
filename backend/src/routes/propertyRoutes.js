const express = require('express');
const {
  getPublicFeed,
  getMyListings,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Public
router.get('/', getPublicFeed);

// Protected - specific path must be declared before the dynamic /:id route
router.get('/mine', requireAuth, getMyListings);
router.post('/', requireAuth, createProperty);
router.put('/:id', requireAuth, updateProperty);
router.delete('/:id', requireAuth, deleteProperty);

// Public (single listing detail)
router.get('/:id', getPropertyById);

module.exports = router;
