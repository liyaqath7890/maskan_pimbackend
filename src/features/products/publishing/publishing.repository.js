import { Publishing } from './publishing.model.js';

export class PublishingRepository {
  async findAll(options = {}) {
    return await Publishing.findAll(options);
  }

  async findById(id, options = {}) {
    return await Publishing.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Publishing.create(data, options);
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

export default new PublishingRepository();
