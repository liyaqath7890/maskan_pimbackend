import { Model, DataTypes } from 'sequelize';

export class RolePermission extends Model {
  static associate(models) {}
}

export default (sequelize) => {
  RolePermission.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    role_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    node_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    can_view: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    can_create: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    can_edit: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    can_delete: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    can_alter: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    can_export: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    can_import: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'RolePermission',
    tableName: 'role_permissions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return RolePermission;
};
