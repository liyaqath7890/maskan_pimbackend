import { models } from '../../../shared/database/models.js';
const { User, Role, PermissionNode, Tenant } = models;
import { generateToken, generateRefreshToken, verifyRefreshToken } from '../../../utils/helpers/jwt.utils.js';
import { ApiError } from '../../../utils/helpers/ApiError.utils.js';

const formatPermissions = (roles) => {
    const permissionMap = {};

    roles.forEach(role => {
        if (!role.permissions) return;
        role.permissions.forEach(p => {
            const code = p.node_code;
            if (!permissionMap[code]) {
                permissionMap[code] = {
                    view: false, create: false, edit: false, delete: false, alter: false, import: false, export: false
                };
            }
            permissionMap[code].view = permissionMap[code].view || p.RolePermission.can_view;
            permissionMap[code].create = permissionMap[code].create || p.RolePermission.can_create;
            permissionMap[code].edit = permissionMap[code].edit || p.RolePermission.can_edit;
            permissionMap[code].delete = permissionMap[code].delete || p.RolePermission.can_delete;
            permissionMap[code].alter = permissionMap[code].alter || p.RolePermission.can_alter;
            permissionMap[code].import = permissionMap[code].import || p.RolePermission.can_import;
            permissionMap[code].export = permissionMap[code].export || p.RolePermission.can_export;
        });
    });

    return permissionMap;
};

export const login = async ({ email, password }) => {
    const user = await User.findOne({
        where: { email },
        include: [
            {
                model: Role,
                as: 'roles',
                include: [
                    {
                        model: PermissionNode,
                        as: 'permissions',
                        through: { attributes: ['can_view', 'can_create', 'can_edit', 'can_delete', 'can_alter', 'can_import', 'can_export'] }
                    }
                ],
                through: { attributes: ['status'] }
            },
            {
                model: Tenant,
                as: 'tenant'
            }
        ]
    });

    if (!user) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const isMatch = await user.validatePassword(password);
    if (!isMatch) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const roleIds = user.roles.map(r => r.id);

    const payload = {
        user_id: user.id,
        tenant_id: user.tenant_id,
        user_type: user.user_type,
        role_ids: roleIds
    };

    const accessToken = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    user.last_login_at = new Date();
    await user.save();

    const permissions = formatPermissions(user.roles);

    return {
        user: {
            id: user.id,
            name: user.user_name,
            email: user.email,
            type: user.user_type,
            tenant: user.tenant ? { id: user.tenant.id, name: user.tenant.tenant_name } : null,
            roles: user.roles.filter(r => r.UserRole && r.UserRole.status === true).map(r => ({ id: r.id, name: r.role_name, code: r.role_code }))
        },
        accessToken,
        refreshToken,
        permissions
    };
};

export const refreshTokenAuth = async (oldRefreshToken) => {
    if (!oldRefreshToken) {
        throw new ApiError(401, 'Refresh token is required');
    }

    const decoded = verifyRefreshToken(oldRefreshToken);

    const user = await User.findByPk(decoded.user_id, {
        include: [
            {
                model: Role,
                as: 'roles',
                through: { attributes: ['status'] }
            }
        ]
    });

    if (!user) {
        throw new ApiError(401, 'Invalid refresh token');
    }

    const roleIds = user.roles.filter(r => r.UserRole.status).map(r => r.id);

    const payload = {
        user_id: user.id,
        tenant_id: user.tenant_id,
        user_type: user.user_type,
        role_ids: roleIds
    };

    const accessToken = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return { accessToken, refreshToken };
};

export default {
    login,
    refreshToken: refreshTokenAuth
};
