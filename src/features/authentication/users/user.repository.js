import { models } from '../../../shared/database/models.js';
import sequelize from '../../../shared/database/connection.js';

export class UserRepository {
  async findAll(options = {}) {
    return await models.User.findAll({
      attributes: { exclude: ['password_hash'] },
      include: [
        {
          model: models.Role,
          as: 'roles',
          through: { attributes: ['status'] }
        }
      ],
      ...options
    });
  }

  async findById(id, options = {}) {
    return await models.User.findByPk(id, {
      attributes: { exclude: ['password_hash'] },
      include: [
        {
          model: models.Role,
          as: 'roles',
          through: { attributes: ['status'] }
        }
      ],
      ...options
    });
  }

  async findByEmail(email) {
    return await models.User.findOne({
      where: { email }
    });
  }

  async create(userData, roleIds = []) {
    const transaction = await sequelize.transaction();
    try {
      const user = await models.User.create(userData, { transaction });
      
      if (roleIds && roleIds.length > 0) {
        const userRoles = roleIds.map(roleId => ({
          user_id: user.id,
          role_id: roleId,
          status: true
        }));
        await models.UserRole.bulkCreate(userRoles, { transaction });
      }

      await transaction.commit();
      return await this.findById(user.id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async update(id, userData, roleIds = null) {
    const transaction = await sequelize.transaction();
    try {
      const user = await models.User.findByPk(id, { transaction });
      if (!user) return null;

      await user.update(userData, { transaction });

      if (Array.isArray(roleIds)) {
        // Delete old role mappings
        await models.UserRole.destroy({ where: { user_id: id }, transaction });
        
        // Add new ones
        if (roleIds.length > 0) {
          const userRoles = roleIds.map(roleId => ({
            user_id: id,
            role_id: roleId,
            status: true
          }));
          await models.UserRole.bulkCreate(userRoles, { transaction });
        }
      }

      await transaction.commit();
      return await this.findById(id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  async delete(id) {
    const transaction = await sequelize.transaction();
    try {
      const user = await models.User.findByPk(id, { transaction });
      if (!user) return false;

      await models.UserRole.destroy({ where: { user_id: id }, transaction });
      await user.destroy({ transaction });

      await transaction.commit();
      return true;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

export default new UserRepository();
