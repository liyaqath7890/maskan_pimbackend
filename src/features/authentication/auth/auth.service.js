import { models } from '../../../shared/database/models.js';
import { generateToken, generateRefreshToken, verifyRefreshToken } from '../../../utils/helpers/jwt.utils.js';
import { ApiError } from '../../../utils/helpers/ApiError.utils.js';
import { sendEmail } from '../../../shared/utils/email.js';
import crypto from 'crypto';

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
    const { User, Role, PermissionNode, Tenant } = models;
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

    const isSuperAdmin = user.roles.some(r => r.role_code === 'SUPER_ADMIN' && r.UserRole && r.UserRole.status === true);
    if (isSuperAdmin) {
        permissions['*'] = {
            view: true, create: true, edit: true, delete: true, alter: true, import: true, export: true
        };
    }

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
    const { User, Role } = models;
    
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

export const acceptInvite = async ({ email, tempPassword, newPassword }) => {
    const { User, Role, PermissionNode, Tenant } = models;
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
        throw new ApiError(401, 'Invalid credentials');
    }

    const isMatch = await user.validatePassword(tempPassword);
    if (!isMatch) {
        throw new ApiError(401, 'Invalid temporary password');
    }

    // Update to new password
    user.password_hash = newPassword;
    user.last_login_at = new Date();
    await user.save();

    return {
        message: 'Password set successfully. Please login to continue.'
    };
};

export const forgotPassword = async ({ email }) => {
    const { User } = models;
    const user = await User.findOne({ where: { email } });
    if (!user) {
        // Return success even if user doesn't exist for security
        return { message: 'If the email exists, a reset code was sent' };
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 15 * 60000); // 15 mins

    user.reset_otp = otp;
    user.reset_otp_expiry = expiry;
    await user.save();

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #4f46e5;">Password Reset</h2>
            <p>You requested a password reset. Your OTP code is:</p>
            <h1 style="background: #f3f4f6; padding: 10px; text-align: center; letter-spacing: 5px;">${otp}</h1>
            <p>This code expires in 15 minutes.</p>
            <p>If you did not request this, please ignore this email.</p>
        </div>
    `;

    await sendEmail({
        to: email,
        subject: 'Your Password Reset OTP',
        html
    });

    return { message: 'If the email exists, a reset code was sent' };
};

export const resetPassword = async ({ email, otp, newPassword }) => {
    const { User, Role, PermissionNode, Tenant } = models;
    const user = await User.findOne({ 
        where: { email, reset_otp: otp },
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
        throw new ApiError(400, 'Invalid OTP or email');
    }

    if (!user.reset_otp_expiry || new Date() > user.reset_otp_expiry) {
        throw new ApiError(400, 'OTP has expired');
    }

    user.password_hash = newPassword;
    user.reset_otp = null;
    user.reset_otp_expiry = null;
    user.last_login_at = new Date();
    await user.save();

    const roleIds = user.roles.map(r => r.id);

    const payload = {
        user_id: user.id,
        tenant_id: user.tenant_id,
        user_type: user.user_type,
        role_ids: roleIds
    };

    const accessToken = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const permissions = formatPermissions(user.roles);

    const isSuperAdmin = user.roles.some(r => r.role_code === 'SUPER_ADMIN' && r.UserRole && r.UserRole.status === true);
    if (isSuperAdmin) {
        permissions['*'] = {
            view: true, create: true, edit: true, delete: true, alter: true, import: true, export: true
        };
    }

    return {
        message: 'Password reset successful',
        user: {
            id: user.id,
            name: user.user_name,
            email: user.email,
            type: user.user_type,
            tenant: user.tenant ? { id: user.tenant.id, name: user.tenant.tenant_name } : null,
            roles: user.roles ? user.roles.filter(r => r.UserRole && r.UserRole.status === true).map(r => ({ id: r.id, name: r.role_name, code: r.role_code })) : []
        },
        accessToken,
        refreshToken,
        permissions
    };
};

export default {
    login,
    refreshToken: refreshTokenAuth,
    acceptInvite,
    forgotPassword,
    resetPassword
};
