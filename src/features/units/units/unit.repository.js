import { models } from '../../../shared/database/models.js';

export class UnitRepository {
  async findAll(query = {}) {
    return await models.Unit.findAll({
      order: [['createdAt', 'DESC']]
    });
  }

  async findById(id) {
    return await models.Unit.findByPk(id);
  }

  async create(data) {
    return await models.Unit.create(data);
  }

  async update(id, data) {
    const record = await this.findById(id);
    if (!record) return null;
    return await record.update(data);
  }

  async delete(id) {
    const record = await this.findById(id);
    if (!record) return false;
    await record.destroy();
    return true;
  }
}

export default new UnitRepository();
