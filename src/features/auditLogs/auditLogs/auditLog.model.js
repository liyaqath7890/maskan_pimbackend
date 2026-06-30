import { Model, DataTypes } from 'sequelize';

export class AuditLog extends Model {
  static associate(models) {
    // Define associations here
  }
}

export default (sequelize) => {
  AuditLog.init({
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
    modelName: 'AuditLog',
    tableName: 'auditlogs',
    timestamps: true,
    underscored: true
  });

  return AuditLog;
};
