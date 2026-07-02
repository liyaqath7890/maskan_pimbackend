import repository from './unit.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class UnitService {
  async getAll(query = {}) {
    return await repository.findAll(query);
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Unit not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    SocketService.broadcast('unit:created', record);
    
    await AuditService.log({
      action: 'CREATE',
      resource: 'Unit',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Unit not found');
    }

    SocketService.broadcast('unit:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Unit',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Unit not found');
    }

    SocketService.broadcast('unit:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Unit',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new UnitService();
