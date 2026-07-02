import { Model, DataTypes } from 'sequelize';

export class AssetFamily extends Model {
  static associate(models) {}
}

export default (sequelize) => {
  AssetFamily.init({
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
    modelName: 'AssetFamily',
    tableName: 'asset_families',
    timestamps: true,
    underscored: true
  });

  return AssetFamily;
};
