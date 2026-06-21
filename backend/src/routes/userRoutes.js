const express = require('express');
const { updateProfile, changePassword } = require('../controllers/userController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth); // every route below requires a valid token

router.patch('/me', updateProfile);
router.patch('/me/password', changePassword);

module.exports = router;
