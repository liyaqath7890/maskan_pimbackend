import repository from './org.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class OrgService {
  async getAll(query = {}) {
    // Add business logic filtering, pagination, etc.
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Org not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    if (!data.name && data.tenant_name) {
      data.name = data.tenant_name;
    }
    const record = await repository.create(data);
    
    // Broadcast event
    SocketService.broadcast('org:created', record);
    
    // Log audit
    await AuditService.log({
      action: 'CREATE',
      resource: 'Org',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Org not found');
    }

    SocketService.broadcast('org:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Org',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Org not found');
    }

    SocketService.broadcast('org:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Org',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new OrgService();
