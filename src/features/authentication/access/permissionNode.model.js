import { Model, DataTypes } from 'sequelize';

export class PermissionNode extends Model {
  static associate(models) {}
}

export default (sequelize) => {
  PermissionNode.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    node_code: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    node_name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    node_type: {
        type: DataTypes.STRING(20)
    },
    parent_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    node_level: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    display_order: {
        type: DataTypes.INTEGER,
        defaultValue: 0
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
    },
    description: {
        type: DataTypes.TEXT
    }
  }, {
    sequelize,
    modelName: 'PermissionNode',
    tableName: 'permission_nodes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return PermissionNode;
};
