import { Model, DataTypes } from 'sequelize';

export class Family extends Model {
  static associate(models) {
    // Define associations here if any
  }
}

export default (sequelize) => {
  Family.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    category: {
      type: DataTypes.STRING,
      allowNull: true
    },
    attributes: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    variant_axes: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'active'
    }
  }, {
    sequelize,
    modelName: 'Family',
    tableName: 'families',
    timestamps: true,
    underscored: true
  });

  return Family;
};
