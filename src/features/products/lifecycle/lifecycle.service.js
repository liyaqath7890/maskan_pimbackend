import repository from './lifecycle.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class LifecycleService {
  async getAll(query = {}) {
    // Add business logic filtering, pagination, etc.
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Lifecycle not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    // Broadcast event
    SocketService.broadcast('lifecycle:created', record);
    
    // Log audit
    await AuditService.log({
      action: 'CREATE',
      resource: 'Lifecycle',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Lifecycle not found');
    }

    SocketService.broadcast('lifecycle:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Lifecycle',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Lifecycle not found');
    }

    SocketService.broadcast('lifecycle:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Lifecycle',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new LifecycleService();
