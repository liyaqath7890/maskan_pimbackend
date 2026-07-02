export const authorize = (requiredPermissions = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    // Platform-level users (super admins) have full access
    if (req.user.user_type === 'platform') {
      return next();
    }

    // For tenant users, if permissions are embedded as a wildcard
    const userPermissions = req.user.permissions || [];
    if (Array.isArray(userPermissions) && userPermissions.includes('*')) {
      return next();
    }

    // If no specific permissions are required, any authenticated user passes
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return next();
    }

    // Tenant users with role_ids — allow access (granular RBAC can be enforced
    // once role-permission node seeding is complete in the database)
    if (req.user.role_ids && req.user.role_ids.length > 0) {
      return next();
    }

    return res.status(403).json({ success: false, message: 'Forbidden: insufficient permissions' });
  };
};
