import repository from './assetType.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class AssetTypeService {
  async getAll(query = {}) {
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('AssetType not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    SocketService.broadcast('assetType:created', record);
    
    await AuditService.log({
      action: 'CREATE',
      resource: 'AssetType',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('AssetType not found');
    }

    SocketService.broadcast('assetType:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'AssetType',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('AssetType not found');
    }

    SocketService.broadcast('assetType:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'AssetType',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new AssetTypeService();
