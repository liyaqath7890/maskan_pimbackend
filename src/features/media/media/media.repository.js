import { Media } from './media.model.js';

export class MediaRepository {
  async findAll(options = {}) {
    return await Media.findAll(options);
  }

  async findById(id, options = {}) {
    return await Media.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Media.create(data, options);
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

export default new MediaRepository();
