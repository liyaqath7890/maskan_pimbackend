import { Model, DataTypes } from 'sequelize';

export class Asset extends Model {
  static associate(models) {}
}

export default (sequelize) => {
  Asset.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Asset',
    tableName: 'assets',
    timestamps: true,
    underscored: true
  });

  return Asset;
};
