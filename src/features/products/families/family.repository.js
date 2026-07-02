import { models } from '../../../shared/database/models.js';

export class FamilyRepository {
  async findAll(options = {}) {
    return await models.Family.findAll(options);
  }

  async findById(id, options = {}) {
    return await models.Family.findByPk(id, options);
  }

  async findByCode(code, options = {}) {
    return await models.Family.findOne({ where: { code }, ...options });
  }

  async create(data, options = {}) {
    return await models.Family.create(data, options);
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

export default new FamilyRepository();
