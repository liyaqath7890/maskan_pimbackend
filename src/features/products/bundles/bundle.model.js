import { Model, DataTypes } from 'sequelize';

export class Bundle extends Model {
  static associate(models) {
    // Define associations here
  }
}

export default (sequelize) => {
  Bundle.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'active'
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Bundle',
    tableName: 'bundles',
    timestamps: true,
    underscored: true
  });

  return Bundle;
};
