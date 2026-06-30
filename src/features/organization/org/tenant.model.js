import { Model, DataTypes } from 'sequelize';

export class Tenant extends Model {
  static associate(models) {}
}

export default (sequelize) => {
  Tenant.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tenant_code: {
        type: DataTypes.STRING(50),
        unique: true
    },
    tenant_name: {
        type: DataTypes.STRING(150)
    },
    domain: {
        type: DataTypes.STRING(100),
        unique: true
    },
    contact_email: {
        type: DataTypes.STRING(100)
    },
    tenant_website: {
        type: DataTypes.STRING(255)
    },
    tenant_logo: {
        type: DataTypes.STRING(255)
    },
    mobile: {
        type: DataTypes.STRING(20)
    },
    status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'Tenant',
    tableName: 'tenants',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return Tenant;
};
