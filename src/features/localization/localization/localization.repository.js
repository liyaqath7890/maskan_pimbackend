import { Localization } from './localization.model.js';

export class LocalizationRepository {
  async findAll(options = {}) {
    return await Localization.findAll(options);
  }

  async findById(id, options = {}) {
    return await Localization.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Localization.create(data, options);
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

export default new LocalizationRepository();
