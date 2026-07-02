import { models } from '../../../shared/database/models.js';

export class NotificationRepository {
  async findAll(options = {}) {
    return await models.Notification.findAll(options);
  }

  async findById(id, options = {}) {
    return await models.Notification.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await models.Notification.create(data, options);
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

export default new NotificationRepository();
