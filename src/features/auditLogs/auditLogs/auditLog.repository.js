import { AuditLog } from './auditLog.model.js';

export class AuditLogRepository {
  async findAll(options = {}) {
    return await AuditLog.findAll(options);
  }

  async findById(id, options = {}) {
    return await AuditLog.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await AuditLog.create(data, options);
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

export default new AuditLogRepository();
