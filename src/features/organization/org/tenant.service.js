import { models } from '../../../shared/database/models.js';

export class TenantService {
  async getAll() {
    return await models.Tenant.findAll();
  }

  async getById(id) {
    const record = await models.Tenant.findByPk(id);
    if (!record) {
      throw new Error('Tenant not found');
    }
    return record;
  }

  async create(data) {
    const { tenant_name, domain, contact_email, mobile } = data;
    // Auto-generate code
    const tenant_code = tenant_name.toUpperCase().replace(/[^A-Z0-9]/g, '_') + '_' + Date.now().toString().slice(-4);
    
    return await models.Tenant.create({
      tenant_name,
      tenant_code,
      domain,
      contact_email,
      mobile,
      status: true
    });
  }

  async update(id, data) {
    const record = await this.getById(id);
    return await record.update(data);
  }

  async delete(id) {
    const record = await this.getById(id);
    await record.destroy();
    return true;
  }
}

export default new TenantService();
