import service from './role.service.js';

export class RoleController {
  async getAll(req, res, next) {
    try {
      const records = await service.getAll(req.query);
      return res.status(200).json({ success: true, data: records });
    } catch (error) {
      next(error);
    }
  }

  async getByTenant(req, res, next) {
    try {
      const { tenantId } = req.params;
      const records = await service.getByTenant(tenantId === 'platform' ? null : tenantId);
      return res.status(200).json({ success: true, data: records });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const record = await service.getById(req.params.id);
      return res.status(200).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const record = await service.create(req.body);
      return res.status(201).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const record = await service.update(req.params.id, req.body);
      return res.status(200).json({ success: true, data: record });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await service.delete(req.params.id);
      return res.status(200).json({ success: true, message: 'Role deleted successfully' });
    } catch (error) {
      next(error);
    }
  }

  async getPermissions(req, res, next) {
    try {
      const permissions = await service.getPermissionNodes();
      return res.status(200).json({ success: true, data: permissions });
    } catch (error) {
      next(error);
    }
  }
}

export default new RoleController();
