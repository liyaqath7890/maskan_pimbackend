import repository from './attribute.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class AttributeService {
  async getAll(query = {}) {
    // Add business logic filtering, pagination, etc.
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Attribute not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    // Broadcast event
    SocketService.broadcast('attribute:created', record);
    
    // Log audit
    await AuditService.log({
      action: 'CREATE',
      resource: 'Attribute',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Attribute not found');
    }

    SocketService.broadcast('attribute:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Attribute',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Attribute not found');
    }

    SocketService.broadcast('attribute:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Attribute',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new AttributeService();
