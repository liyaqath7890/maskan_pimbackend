import { DigitalProduct } from './digitalProduct.model.js';

export class DigitalProductRepository {
  async findAll(options = {}) {
    return await DigitalProduct.findAll(options);
  }

  async findById(id, options = {}) {
    return await DigitalProduct.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await DigitalProduct.create(data, options);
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

export default new DigitalProductRepository();
