import repository from './user.repository.js';
import { sendInvitationEmail } from '../../../shared/utils/email.js';
import bcrypt from 'bcrypt';
import { models } from '../../../shared/database/models.js';

export class UserService {
  async getAll(query = {}) {
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('User not found');
    }
    return record;
  }

  async inviteUser(data, userContext = {}) {
    const { email, user_name, tenant_id, role_ids } = data;

    // Check if user already exists
    const existingUser = await repository.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Generate temporary password
    const tempPassword = `Welcome@${Math.floor(100000 + Math.random() * 900000)}`;

    // Get the name of the first role for the email template
    let roleName = 'Member';
    if (role_ids && role_ids.length > 0) {
      const role = await models.Role.findByPk(role_ids[0]);
      if (role) {
        roleName = role.role_name;
      }
    }

    // Create user in the database
    const user = await repository.create({
      email,
      password_hash: tempPassword,
      user_name: user_name || email.split('@')[0], 
      status: true, 
      tenant_id: tenant_id !== undefined ? tenant_id : (userContext.tenant_id || null)
    }, role_ids);

    // Send invitation email
    const inviteLink = `${process.env.CORS_ORIGIN || 'http://localhost:5173'}/accept-invite?email=${encodeURIComponent(email)}&temp=${encodeURIComponent(tempPassword)}`;
    
    // Attempt to get tenant name for organization
    let organizationName = "Maskan";
    if (user.tenant_id) {
        const tenant = await models.Tenant.findByPk(user.tenant_id);
        if (tenant) {
            organizationName = tenant.tenant_name;
        }
    }

    await sendInvitationEmail({
      to: email,
      inviteLink,
      roleName,
      email,
      recipientName: user.user_name || email.split('@')[0],
      organizationName
    });

    return user;
  }

  async update(id, data) {
    const { user_name, phone, status, role_ids } = data;
    const userData = {};
    if (user_name !== undefined) userData.user_name = user_name;
    if (phone !== undefined) userData.phone = phone;
    if (status !== undefined) userData.status = status;

    return await repository.update(id, userData, role_ids);
  }

  async delete(id) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('User not found');
    }
    return true;
  }
}

export default new UserService();
