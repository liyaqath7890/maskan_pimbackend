import service from './tenant.service.js';

export class TenantController {
  async getAll(req, res, next) {
    try {
      const records = await service.getAll();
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
      return res.status(200).json({ success: true, message: 'Tenant deleted successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export default new TenantController();
