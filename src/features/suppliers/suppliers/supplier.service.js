import repository from './supplier.repository.js';
import { SocketService } from '../../../shared/services/socket.service.js';
import { AuditService } from '../../../shared/services/audit.service.js';

export class SupplierService {
  async getAll(query = {}) {
    // Add business logic filtering, pagination, etc.
    return await repository.findAll();
  }

  async getById(id) {
    const record = await repository.findById(id);
    if (!record) {
      throw new Error('Supplier not found');
    }
    return record;
  }

  async create(data, userContext = {}) {
    const record = await repository.create(data);
    
    // Broadcast event
    SocketService.broadcast('supplier:created', record);
    
    // Log audit
    await AuditService.log({
      action: 'CREATE',
      resource: 'Supplier',
      resourceId: record.id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async update(id, data, userContext = {}) {
    const record = await repository.update(id, data);
    if (!record) {
      throw new Error('Supplier not found');
    }

    SocketService.broadcast('supplier:updated', record);

    await AuditService.log({
      action: 'UPDATE',
      resource: 'Supplier',
      resourceId: id,
      userId: userContext.id || 'system',
      details: data
    });

    return record;
  }

  async delete(id, userContext = {}) {
    const deleted = await repository.delete(id);
    if (!deleted) {
      throw new Error('Supplier not found');
    }

    SocketService.broadcast('supplier:deleted', { id });

    await AuditService.log({
      action: 'DELETE',
      resource: 'Supplier',
      resourceId: id,
      userId: userContext.id || 'system'
    });

    return true;
  }
}

export default new SupplierService();
