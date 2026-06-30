import { Model, DataTypes } from 'sequelize';

export class Approval extends Model {
  static associate(models) {
    // Define associations here
  }
}

export default (sequelize) => {
  Approval.init({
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
    modelName: 'Approval',
    tableName: 'approvals',
    timestamps: true,
    underscored: true
  });

  return Approval;
};
