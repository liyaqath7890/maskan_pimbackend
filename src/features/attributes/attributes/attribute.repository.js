import { Attribute } from './attribute.model.js';

export class AttributeRepository {
  async findAll(options = {}) {
    return await Attribute.findAll(options);
  }

  async findById(id, options = {}) {
    return await Attribute.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Attribute.create(data, options);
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

export default new AttributeRepository();
