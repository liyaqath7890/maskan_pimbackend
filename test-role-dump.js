import 'dotenv/config';
import { initializeDatabaseModels, models } from './src/shared/database/models.js';
import roleRepo from './src/features/authentication/access/role.repository.js';

async function test() {
  try {
    initializeDatabaseModels();
    const role = await roleRepo.findById(2); // Assuming role 2 is 'Admin' or has permissions
    if (role) {
      console.log(JSON.stringify(role.toJSON(), null, 2));
    } else {
      console.log("No role 2");
    }
  } catch (err) {
    console.error("Test Error:", err);
  }
  process.exit();
}
test();
