import { Setting } from './setting.model.js';

export class SettingRepository {
  async findAll(options = {}) {
    return await Setting.findAll(options);
  }

  async findById(id, options = {}) {
    return await Setting.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Setting.create(data, options);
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

export default new SettingRepository();
