import { models } from '../../../shared/database/models.js';

export class VariantRepository {
  async findAll(options = {}) {
    return await models.Variant.findAll(options);
  }

  async findById(id, options = {}) {
    return await models.Variant.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await models.Variant.create(data, options);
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
