import { Report } from './report.model.js';

export class ReportRepository {
  async findAll(options = {}) {
    return await Report.findAll(options);
  }

  async findById(id, options = {}) {
    return await Report.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Report.create(data, options);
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

export default new ReportRepository();
