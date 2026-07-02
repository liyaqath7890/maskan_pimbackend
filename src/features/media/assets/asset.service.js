import repository from './asset.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class AssetService {
  async getAll(query = {}) {
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Asset not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    SocketService.broadcast('asset:created', record);
    
    await AuditService.log({
      action: 'CREATE',
      resource: 'Asset',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Asset not found');
    }

    SocketService.broadcast('asset:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Asset',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Asset not found');
    }

    SocketService.broadcast('asset:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Asset',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new AssetService();
