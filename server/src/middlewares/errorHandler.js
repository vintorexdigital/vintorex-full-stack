// Express error-handling middleware (must be 4-arg). Attaches a JSON error.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  // Zod validation failures → 400 with field details.
  if (err && err.name === 'ZodError') {
    return res.status(400).json({ error: 'Validation failed', issues: err.issues });
  }

  const status = err.status || 500;
  console.error('[error]', err.message);
  res.status(status).json({
    error: err.expose ? err.message : 'Internal Server Error',
    ...(process.env.NODE_ENV !== 'production' ? { stack: err.stack } : {}),
  });
}

// Wrap async route handlers so thrown errors reach errorHandler.
export function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}
