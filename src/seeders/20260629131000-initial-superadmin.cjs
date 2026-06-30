'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    
    try {
      // 1. Create Root Permission Node (PIM System)
      const [pimSystemNode] = await queryInterface.bulkInsert('permission_nodes', [{
        node_code: 'PIM_SYSTEM',
        node_name: 'PIM System',
        node_type: 'module',
        parent_id: null,
        node_level: 1,
        display_order: 1,
        can_view: true,
        can_create: false,
        can_edit: false,
        can_delete: false,
        created_at: new Date(),
        updated_at: new Date()
      }], { returning: true, transaction });

      // 2. Create child nodes (Settings, Users, Roles)
      const childNodes = await queryInterface.bulkInsert('permission_nodes', [
        {
          node_code: 'USERS_MANAGEMENT',
          node_name: 'Users Management',
          node_type: 'feature',
          parent_id: pimSystemNode.id,
          node_level: 2,
          display_order: 1,
          can_view: true,
          can_create: true,
          can_edit: true,
          can_delete: true,
          created_at: new Date(),
          updated_at: new Date()
        },
        {
          node_code: 'ROLES_MANAGEMENT',
          node_name: 'Roles Management',
          node_type: 'feature',
          parent_id: pimSystemNode.id,
          node_level: 2,
          display_order: 2,
          can_view: true,
          can_create: true,
          can_edit: true,
          can_delete: true,
          created_at: new Date(),
          updated_at: new Date()
        },
        {
          node_code: 'TENANTS_MANAGEMENT',
          node_name: 'Tenants Management',
          node_type: 'feature',
          parent_id: pimSystemNode.id,
          node_level: 2,
          display_order: 3,
          can_view: true,
          can_create: true,
          can_edit: true,
          can_delete: true,
          created_at: new Date(),
          updated_at: new Date()
        }
      ], { returning: true, transaction });

      // 3. Create Super Admin Role
      const [superAdminRole] = await queryInterface.bulkInsert('roles', [{
        tenant_id: null,
        role_code: 'SUPER_ADMIN',
        role_name: 'Super Admin',
        description: 'System Administrator with full access to all tenant and platform features',
        role_type: 'platform',
        is_system_role: true,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      }], { returning: true, transaction });

      // 4. Assign all permissions to Super Admin role
      const allNodes = [pimSystemNode, ...childNodes];
      const rolePermissions = allNodes.map(node => ({
        role_id: superAdminRole.id,
        node_id: node.id,
        can_view: node.can_view,
        can_create: node.can_create,
        can_edit: node.can_edit,
        can_delete: node.can_delete,
        can_alter: false,
        can_export: false,
        can_import: false,
        created_at: new Date(),
        updated_at: new Date()
      }));

      await queryInterface.bulkInsert('role_permissions', rolePermissions, { transaction });

      // 5. Create Super Admin User
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@123', salt);

      const [superAdminUser] = await queryInterface.bulkInsert('users', [{
        tenant_id: null,
        email: 'superadmin@maskan.com',
        user_name: 'Super Admin',
        user_type: 'platform',
        password_hash: hashedPassword,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      }], { returning: true, transaction });

      // 6. Assign Super Admin Role to Super Admin User
      await queryInterface.bulkInsert('user_roles', [{
        user_id: superAdminUser.id,
        role_id: superAdminRole.id,
        status: true,
        created_at: new Date(),
        updated_at: new Date()
      }], { transaction });

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.bulkDelete('user_roles', null, { transaction });
      await queryInterface.bulkDelete('users', { email: 'superadmin@maskan.com' }, { transaction });
      await queryInterface.bulkDelete('role_permissions', null, { transaction });
      await queryInterface.bulkDelete('roles', { role_code: 'SUPER_ADMIN' }, { transaction });
      await queryInterface.bulkDelete('permission_nodes', null, { transaction });
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
};
