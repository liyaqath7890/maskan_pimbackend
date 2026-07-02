import logger from '../utils/logger.js';

export const errorMiddleware = (err, req, res, next) => {
  // Use statusCode if available, otherwise status, otherwise default to 500
  const status = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  // Log the error using winston
  logger.error({
    message: err.message,
    stack: err.stack,
    status,
    path: req.originalUrl,
    method: req.method,
    ip: req.ip
  });

  res.status(status).json({
    success: false,
    status,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};
