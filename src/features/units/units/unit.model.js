import { Model, DataTypes } from 'sequelize';

export class Unit extends Model {
  static associate(models) {
    // Define associations here if any
  }
}

export default (sequelize) => {
  Unit.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    symbol: { type: DataTypes.STRING, allowNull: true },
    unitType: { type: DataTypes.STRING, field: 'unit_type', allowNull: true },
    conversionFactor: { type: DataTypes.FLOAT, field: 'conversion_factor', defaultValue: 1 },
    baseUnit: { type: DataTypes.STRING, field: 'base_unit', allowNull: true },
    status: { type: DataTypes.STRING, defaultValue: 'active' },
    description: { type: DataTypes.TEXT, allowNull: true },
    createdBy: { type: DataTypes.STRING, field: 'created_by', allowNull: true }
  }, {
    sequelize,
    modelName: 'Unit',
    tableName: 'units',
    timestamps: true,
    underscored: true
  });
  return Unit;
};
