/**
 * Catches errors forwarded via next(err) and maps them to clean HTTP responses.
 * Keeps controllers free of repetitive try/catch -> status mapping logic.
 */
function errorHandler(err, _req, res, _next) {
  console.error(err);

  // Mongoose validation errors -> 400
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: 'Validation failed', errors: messages });
  }

  // Mongoose duplicate key error (unique email/username) -> 400
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(400).json({ message: `That ${field} is already in use` });
  }

  // Malformed ObjectId in a route param -> 400
  if (err.name === 'CastError') {
    return res.status(400).json({ message: `Invalid ${err.path}` });
  }

  const status = err.statusCode || 500;
  const message = status === 500 ? 'Something went wrong on the server' : err.message;
  res.status(status).json({ message });
}

function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

module.exports = { errorHandler, notFound };
