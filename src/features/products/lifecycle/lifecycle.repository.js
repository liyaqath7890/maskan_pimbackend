import { models } from '../../../shared/database/models.js';

export class LifecycleRepository {
  async findAll(options = {}) {
    return await models.Lifecycle.findAll(options);
  }

  async findById(id, options = {}) {
    return await models.Lifecycle.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await models.Lifecycle.create(data, options);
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

export default new LifecycleRepository();
