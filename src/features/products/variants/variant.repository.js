import { Variant } from './variant.model.js';

export class VariantRepository {
  async findAll(options = {}) {
    return await Variant.findAll(options);
  }

  async findById(id, options = {}) {
    return await Variant.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Variant.create(data, options);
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

export default new VariantRepository();
