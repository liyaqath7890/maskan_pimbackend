import { AuditService } from '../services/audit.service.js';

export const audit = (action) => {
  return async (req, res, next) => {
    // Capture details, request info
    const originalSend = res.send;
    
    res.send = function (body) {
      res.send = originalSend;
      originalSend.call(this, body);

      // Perform non-blocking background logging
      try {
        const parsedBody = JSON.parse(body);
        if (res.statusCode >= 200 && res.statusCode < 300) {
          AuditService.log({
            action,
            resource: req.baseUrl.split('/').pop(),
            resourceId: req.params.id || (parsedBody.data ? parsedBody.data.id : null),
            userId: req.user ? req.user.id : 'anonymous',
            details: {
              method: req.method,
              query: req.query,
              ip: req.ip
            }
          });
        }
      } catch (e) {
        // Suppress audit failure in middleware to not crash app
      }
    };

    next();
  };
};
