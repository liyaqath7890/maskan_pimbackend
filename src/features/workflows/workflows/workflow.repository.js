import { Workflow } from './workflow.model.js';

export class WorkflowRepository {
  async findAll(options = {}) {
    return await Workflow.findAll(options);
  }

  async findById(id, options = {}) {
    return await Workflow.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Workflow.create(data, options);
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

export default new WorkflowRepository();
