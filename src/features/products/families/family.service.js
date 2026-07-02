import repository from './family.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class FamilyService {
  async getAll(query = {}) {
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Family not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    SocketService.broadcast('family:created', record);
    
    await AuditService.log({
      action: 'CREATE',
      resource: 'Family',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Family not found');
    }

    SocketService.broadcast('family:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Family',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Family not found');
    }

    SocketService.broadcast('family:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Family',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new FamilyService();
