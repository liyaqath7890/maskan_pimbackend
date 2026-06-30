import { Org } from './org.model.js';

export class OrgRepository {
  async findAll(options = {}) {
    return await Org.findAll(options);
  }

  async findById(id, options = {}) {
    return await Org.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Org.create(data, options);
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

export default new OrgRepository();
