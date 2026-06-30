'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tenants', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      tenant_code: {
        type: Sequelize.STRING(50),
        unique: true
      },
      tenant_name: {
        type: Sequelize.STRING(150)
      },
      domain: {
        type: Sequelize.STRING(100),
        unique: true
      },
      contact_email: {
        type: Sequelize.STRING(100)
      },
      tenant_website: {
        type: Sequelize.STRING(255)
      },
      tenant_logo: {
        type: Sequelize.STRING(255)
      },
      mobile: {
        type: Sequelize.STRING(20)
      },
      status: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });

    await queryInterface.addIndex('tenants', ['tenant_code'], { unique: true });
    await queryInterface.addIndex('tenants', ['domain'], { unique: true });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tenants');
  }
};
