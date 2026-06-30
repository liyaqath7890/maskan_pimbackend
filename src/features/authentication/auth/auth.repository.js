import { Auth } from './auth.model.js';

export class AuthRepository {
  async findAll(options = {}) {
    return await Auth.findAll(options);
  }

  async findById(id, options = {}) {
    return await Auth.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Auth.create(data, options);
  }

  async update(id, data, options = {}) {
    const record = await this.findById(id, options);
    if (!record) return null;
    return await record.update(data, options);
  }

  async delete(id, options = {}) {
    const record = await this.findById(id, options);
    if (!record) return false;
    await record.destroy(options);
    return true;
  }
}

export default new AuthRepository();
