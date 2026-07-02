import repository from './role.repository.js';
import { models } from '../../../shared/database/models.js';

export class RoleService {
  async getAll(query = {}) {
    return await repository.findAll();
  }

  async getByTenant(tenantId) {
    if (tenantId === 'all') {
      return await repository.findAll();
    }
    return await repository.findAll({
      where: tenantId
        ? { tenant_id: tenantId }
        : { tenant_id: null }
    });
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Role not found');
    }
    return record;
  }

  async create(data) {
    const { role_name, description, permissions, tenant_id } = data;
    // Generate role code from name: Admin Editor -> ADMIN_EDITOR
    const role_code = role_name.toUpperCase().replace(/[^A-Z0-9]/g, '_');
    
    return await repository.create({
      role_name,
      role_code,
      description,
      tenant_id: tenant_id || null,
      role_type: tenant_id ? 'tenant' : 'platform',
      is_system_role: false,
      status: true
    }, permissions);
  }

  async update(id, data) {
    const { role_name, description, permissions, status } = data;
    const roleData = {};
    if (role_name) {
      roleData.role_name = role_name;
      roleData.role_code = role_name.toUpperCase().replace(/[^A-Z0-9]/g, '_');
    }
    if (description !== undefined) {
      roleData.description = description;
    }
    if (status !== undefined) {
      roleData.status = status;
    }

    return await repository.update(id, roleData, permissions);
  }

  async delete(id) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Role not found');
    }
    return true;
  }

  // Get all permission nodes currently in database
  async getPermissionNodes() {
    return await models.PermissionNode.findAll();
  }
}

export default new RoleService();
