import { Bundle } from './bundle.model.js';

export class BundleRepository {
  async findAll(options = {}) {
    return await Bundle.findAll(options);
  }

  async findById(id, options = {}) {
    return await Bundle.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Bundle.create(data, options);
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

export default new BundleRepository();
