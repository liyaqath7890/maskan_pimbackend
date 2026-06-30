import { Channel } from './channel.model.js';

export class ChannelRepository {
  async findAll(options = {}) {
    return await Channel.findAll(options);
  }

  async findById(id, options = {}) {
    return await Channel.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Channel.create(data, options);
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

export default new ChannelRepository();
