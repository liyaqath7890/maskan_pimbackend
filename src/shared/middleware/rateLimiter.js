// Simple memory-based rate limiting placeholder since express-rate-limit is optional
const cache = new Map();

export const rateLimiter = (options = {}) => {
  const windowMs = options.windowMs || 15 * 60 * 1000; // 15 mins
  const max = options.max || 100; // limits to 100 requests per window

  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    
    if (!cache.has(ip)) {
      cache.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }

    const data = cache.get(ip);
    if (now > data.resetTime) {
      data.count = 1;
      data.resetTime = now + windowMs;
      return next();
    }

    data.count++;
    if (data.count > max) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests, please try again later.'
      });
    }

    next();
  };
};
