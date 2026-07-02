import { Sequelize } from 'sequelize';
import dbConfig from '../config/database.config.cjs';
import { initializeDatabaseModels } from './models.js';

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

let sequelize;

if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

export const connectDatabase = async () => {
  try {
    // Initialize models
    initializeDatabaseModels();
    
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    if (env === 'development' || env === 'test') {
      await sequelize.sync({ alter: true });
      console.log('Database schema synced successfully.');

      const { PermissionNode } = sequelize.models;
      if (PermissionNode) {
        const requiredNodes = [
          { node_code: 'products.items', node_name: 'Products', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'products.families', node_name: 'Product Families', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'products.categories', node_name: 'Category Trees', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'products.variants', node_name: 'Variant Management', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'products.attributes', node_name: 'Attribute Management', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'masters.brands', node_name: 'Brands', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'masters.units', node_name: 'Units', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'inventory.stock', node_name: 'Inventory Stock', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'inventory.adjustments', node_name: 'Inventory Adjustments', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'settings.users', node_name: 'Users', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'settings.roles', node_name: 'Roles & Permissions', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'settings.integrations', node_name: 'Integrations', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'reports.sales', node_name: 'Sales Reports', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true },
          { node_code: 'reports.inventory', node_name: 'Inventory Reports', node_type: 'feature', can_view: true, can_create: true, can_edit: true, can_delete: true }
        ];

        for (const node of requiredNodes) {
          const [record, created] = await PermissionNode.findOrCreate({
            where: { node_code: node.node_code },
            defaults: node
          });
        }
        console.log('Permission nodes seeded successfully.');
      }
    }
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    if (env === 'production') {
      throw error;
    }
  }
};

export default sequelize;
