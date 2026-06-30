import repository from './brand.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class BrandService {
  async getAll(query = {}) {
    // Add business logic filtering, pagination, etc.
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Brand not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    // Broadcast event
    SocketService.broadcast('brand:created', record);
    
    // Log audit
    await AuditService.log({
      action: 'CREATE',
      resource: 'Brand',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Brand not found');
    }

    SocketService.broadcast('brand:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Brand',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Brand not found');
    }

    SocketService.broadcast('brand:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Brand',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new BrandService();
