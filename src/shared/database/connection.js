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
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    if (env === 'production') {
      throw error;
    }
  }
};

export default sequelize;
