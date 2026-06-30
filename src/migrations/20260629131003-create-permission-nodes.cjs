'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('permission_nodes', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      node_code: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true
      },
      node_name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      node_type: {
        type: Sequelize.STRING(20)
      },
      parent_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'permission_nodes',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      node_level: {
        type: Sequelize.INTEGER,
        defaultValue: 1
      },
      display_order: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      can_view: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      can_create: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      can_edit: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      can_delete: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      can_alter: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      can_export: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      can_import: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      description: {
        type: Sequelize.TEXT
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      updated_at: {
        type: Sequelize.DATE
      }
    });

    await queryInterface.addIndex('permission_nodes', ['node_code'], { unique: true });
    await queryInterface.addIndex('permission_nodes', ['parent_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('permission_nodes');
  }
};
