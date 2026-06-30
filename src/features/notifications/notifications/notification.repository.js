import { Notification } from './notification.model.js';

export class NotificationRepository {
  async findAll(options = {}) {
    return await Notification.findAll(options);
  }

  async findById(id, options = {}) {
    return await Notification.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Notification.create(data, options);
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
