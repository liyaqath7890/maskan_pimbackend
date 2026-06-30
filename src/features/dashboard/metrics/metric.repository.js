import { Metric } from './metric.model.js';

export class MetricRepository {
  async findAll(options = {}) {
    return await Metric.findAll(options);
  }

  async findById(id, options = {}) {
    return await Metric.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Metric.create(data, options);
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

export default new MetricRepository();
