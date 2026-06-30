import { Model, DataTypes } from 'sequelize';

export class ConfigurableProduct extends Model {
  static associate(models) {
    // Define associations here
  }
}

export default (sequelize) => {
  ConfigurableProduct.init({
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
    modelName: 'ConfigurableProduct',
    tableName: 'configurableproducts',
    timestamps: true,
    underscored: true
  });

  return ConfigurableProduct;
};
