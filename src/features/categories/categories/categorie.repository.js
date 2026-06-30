import { Categorie } from './categorie.model.js';

export class CategorieRepository {
  async findAll(options = {}) {
    return await Categorie.findAll(options);
  }

  async findById(id, options = {}) {
    return await Categorie.findByPk(id, options);
  }

  async create(data, options = {}) {
    return await Categorie.create(data, options);
  }

  async update(id, data, options = {}) {
    const record = await this.findById(id, options);
    if (!record) return null;
    return await record.update(data, options);
  }

  async delete(id, options = {}) {
    const record = await this.findById(id, options);
    if (!record) return false;
    await record.destroy(options);
    return true;
  }
}

export default new CategorieRepository();
