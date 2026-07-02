import 'dotenv/config';
import { initializeDatabaseModels, models } from './src/shared/database/models.js';

async function test() {
  try {
    initializeDatabaseModels();
    const nodes = await models.PermissionNode.findAll();
    console.log("Permission Nodes:", nodes.map(n => n.toJSON()));
  } catch (err) {
    console.error("Test Error:", err);
  }
  process.exit();
}
test();
