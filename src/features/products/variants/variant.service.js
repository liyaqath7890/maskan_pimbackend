import repository from './variant.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class VariantService {
  async getAll(query = {}) {
    // Add business logic filtering, pagination, etc.
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Variant not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    // Broadcast event
    SocketService.broadcast('variant:created', record);
    
    // Log audit
    await AuditService.log({
      action: 'CREATE',
      resource: 'Variant',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Variant not found');
    }

    SocketService.broadcast('variant:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Variant',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Variant not found');
    }

    SocketService.broadcast('variant:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Variant',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new VariantService();
