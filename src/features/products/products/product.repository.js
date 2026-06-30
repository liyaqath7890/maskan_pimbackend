import { Product } from './product.model.js';

export class ProductRepository {
  async findAll(options = {}) {
    return await Product.findAll(options);
  }

  async findById(id, options = {}) {
    return await Product.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Product.create(data, options);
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

export default new ProductRepository();
