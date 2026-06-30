import { Brand } from './brand.model.js';

export class BrandRepository {
  async findAll(options = {}) {
    return await Brand.findAll(options);
  }

  async findById(id, options = {}) {
    return await Brand.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Brand.create(data, options);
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

export default new BrandRepository();
