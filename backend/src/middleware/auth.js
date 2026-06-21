const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Protects a route: requires a valid, non-expired Bearer token.
 * On success, attaches the authenticated user's document to req.user.
 */
async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const [scheme, token] = authHeader.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Authorization token missing or malformed' });
    }

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      const message =
        err.name === 'TokenExpiredError' ? 'Session expired, please log in again' : 'Invalid token';
      return res.status(401).json({ message });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      return res.status(401).json({ message: 'User associated with this token no longer exists' });
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { requireAuth };
