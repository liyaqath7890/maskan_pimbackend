import { models } from '../../../shared/database/models.js';
import sequelize from '../../../shared/database/connection.js';

export class RoleRepository {
  async findAll(options = {}) {
    return await models.Role.findAll({
      include: [
        {
          model: models.PermissionNode,
          as: 'permissions',
          through: { attributes: ['can_view', 'can_create', 'can_edit', 'can_delete', 'can_alter', 'can_import', 'can_export'] }
        }
      ],
      ...options
    });
  }

  async findById(id, options = {}) {
    return await models.Role.findByPk(id, {
      include: [
        {
          model: models.PermissionNode,
          as: 'permissions',
          through: { attributes: ['can_view', 'can_create', 'can_edit', 'can_delete', 'can_alter', 'can_import', 'can_export'] }
        }
      ],
      ...options
    });
  }

  async create(roleData, permissions = []) {
    const transaction = await sequelize.transaction();
    try {
      const role = await models.Role.create(roleData, { transaction });
      
      if (permissions && permissions.length > 0) {
        const validPermissions = permissions.filter(p => p.node_id != null);
        if (validPermissions.length > 0) {
          const rolePermissions = validPermissions.map(p => ({
            role_id: role.id,
            node_id: p.node_id,
            can_view: p.can_view || false,
            can_create: p.can_create || false,
            can_edit: p.can_edit || false,
            can_delete: p.can_delete || false,
            can_alter: p.can_alter || false,
            can_import: p.can_import || false,
            can_export: p.can_export || false
          }));
          await models.RolePermission.bulkCreate(rolePermissions, { transaction });
        }
      }
      
      await transaction.commit();
      return await this.findById(role.id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async update(id, roleData, permissions = []) {
    const transaction = await sequelize.transaction();
    try {
      const role = await models.Role.findByPk(id, { transaction });
      if (!role) return null;

      await role.update(roleData, { transaction });

      // Sync permissions: Delete old permissions first
      await models.RolePermission.destroy({
        where: { role_id: id },
        transaction
      });

      // Insert new permissions
      if (permissions && permissions.length > 0) {
        const validPermissions = permissions.filter(p => p.node_id != null);
        if (validPermissions.length > 0) {
          const rolePermissions = validPermissions.map(p => ({
            role_id: id,
            node_id: p.node_id,
            can_view: p.can_view || false,
            can_create: p.can_create || false,
            can_edit: p.can_edit || false,
            can_delete: p.can_delete || false,
            can_alter: p.can_alter || false,
            can_import: p.can_import || false,
            can_export: p.can_export || false
          }));
          // Use bulkCreate instead of bulkInsert on the model
          await models.RolePermission.bulkCreate(rolePermissions, { transaction });
        }
      }

      await transaction.commit();
      return await this.findById(id);
    } catch (error) {
      await transaction.rollback();
      console.error('BULK CREATE ERROR FULL:', error);
      if (error.original) {
        console.error('ORIGINAL ERROR:', error.original);
      }
      throw error;
    }
  }

  async delete(id) {
    const transaction = await sequelize.transaction();
    try {
      const role = await models.Role.findByPk(id, { transaction });
      if (!role) return false;

      // Delete associations first
      await models.RolePermission.destroy({ where: { role_id: id }, transaction });
      await models.UserRole.destroy({ where: { role_id: id }, transaction });
      
      await role.destroy({ transaction });
      
      await transaction.commit();
      return true;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

export default new RoleRepository();
