import dbConfig from './src/shared/config/database.config.cjs';
console.log('Resolved database config:', {
  ...dbConfig.development,
  password: dbConfig.development.password ? '***' : undefined
});
