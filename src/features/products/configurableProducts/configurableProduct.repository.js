import { ConfigurableProduct } from './configurableProduct.model.js';

export class ConfigurableProductRepository {
  async findAll(options = {}) {
    return await ConfigurableProduct.findAll(options);
  }

  async findById(id, options = {}) {
    return await ConfigurableProduct.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await ConfigurableProduct.create(data, options);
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

export default new ConfigurableProductRepository();
