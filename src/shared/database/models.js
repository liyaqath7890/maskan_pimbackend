import sequelize from './connection.js';

const models = {};

export const registerModel = (name, modelInit) => {
  models[name] = modelInit(sequelize);
  return models[name];
};

export const associateModels = () => {
  Object.keys(models).forEach((modelName) => {
    if (models[modelName].associate) {
      models[modelName].associate(models);
    }
  });

  // Explicit RBAC Associations
  if (models.Tenant && models.User) {
    models.User.belongsTo(models.Tenant, { foreignKey: 'tenant_id', as: 'tenant' });
    models.Tenant.hasMany(models.User, { foreignKey: 'tenant_id', as: 'users' });
  }

  if (models.Tenant && models.Role) {
    models.Role.belongsTo(models.Tenant, { foreignKey: 'tenant_id', as: 'tenant' });
    models.Tenant.hasMany(models.Role, { foreignKey: 'tenant_id', as: 'roles' });
  }

  if (models.Role && models.PermissionNode && models.RolePermission) {
    models.Role.belongsToMany(models.PermissionNode, {
      through: models.RolePermission,
      foreignKey: 'role_id',
      otherKey: 'node_id',
      as: 'permissions'
    });
    models.PermissionNode.belongsToMany(models.Role, {
      through: models.RolePermission,
      foreignKey: 'node_id',
      otherKey: 'role_id',
      as: 'roles'
    });
  }

  if (models.User && models.Role && models.UserRole) {
    models.User.belongsToMany(models.Role, {
      through: models.UserRole,
      foreignKey: 'user_id',
      otherKey: 'role_id',
      as: 'roles'
    });
    models.Role.belongsToMany(models.User, {
      through: models.UserRole,
      foreignKey: 'role_id',
      otherKey: 'user_id',
      as: 'users'
    });
  }
};

import tenantModelInit from '../../features/organization/org/tenant.model.js';
import userModelInit from '../../features/authentication/users/user.model.js';
import roleModelInit from '../../features/authentication/access/role.model.js';
import permissionNodeModelInit from '../../features/authentication/access/permissionNode.model.js';
import rolePermissionModelInit from '../../features/authentication/access/rolePermission.model.js';
import userRoleModelInit from '../../features/authentication/access/userRole.model.js';
import orgModelInit from '../../features/organization/org/org.model.js';
import metricModelInit from '../../features/dashboard/metrics/metric.model.js';
import productModelInit from '../../features/products/products/product.model.js';
import variantModelInit from '../../features/products/variants/variant.model.js';
import bundleModelInit from '../../features/products/bundles/bundle.model.js';
import configurableProductModelInit from '../../features/products/configurableProducts/configurableProduct.model.js';
import digitalProductModelInit from '../../features/products/digitalProducts/digitalProduct.model.js';
import lifecycleModelInit from '../../features/products/lifecycle/lifecycle.model.js';
import approvalModelInit from '../../features/products/approvals/approval.model.js';
import publishingModelInit from '../../features/products/publishing/publishing.model.js';
import catalogModelInit from '../../features/catalogs/catalogs/catalog.model.js';
import categorieModelInit from '../../features/categories/categories/categorie.model.js';
import brandModelInit from '../../features/brands/brands/brand.model.js';
import attributeModelInit from '../../features/attributes/attributes/attribute.model.js';
import mediaModelInit from '../../features/media/media/media.model.js';
import pricingModelInit from '../../features/pricing/pricing/pricing.model.js';
import inventoryModelInit from '../../features/inventory/inventory/inventory.model.js';
import supplierModelInit from '../../features/suppliers/suppliers/supplier.model.js';
import localizationModelInit from '../../features/localization/localization/localization.model.js';
import workflowModelInit from '../../features/workflows/workflows/workflow.model.js';
import integrationModelInit from '../../features/integrations/integrations/integration.model.js';
import channelModelInit from '../../features/channels/channels/channel.model.js';
import importModelInit from '../../features/imports/imports/import.model.js';
import exportModelInit from '../../features/exports/exports/export.model.js';
import notificationModelInit from '../../features/notifications/notifications/notification.model.js';
import reportModelInit from '../../features/reports/reports/report.model.js';
import settingModelInit from '../../features/settings/settings/setting.model.js';
import auditLogModelInit from '../../features/auditLogs/auditLogs/auditLog.model.js';
import familyModelInit from '../../features/products/families/family.model.js';
import assetTypeModelInit from '../../features/media/assetTypes/assetType.model.js';
import assetFamilyModelInit from '../../features/media/assetFamilies/assetFamily.model.js';
import assetModelInit from '../../features/media/assets/asset.model.js';
import unitModelInit from '../../features/units/units/unit.model.js';


export const initializeDatabaseModels = () => {
  registerModel('Tenant', tenantModelInit);
  registerModel('User', userModelInit);
  registerModel('Role', roleModelInit);
  registerModel('PermissionNode', permissionNodeModelInit);
  registerModel('RolePermission', rolePermissionModelInit);
  registerModel('UserRole', userRoleModelInit);
  registerModel('Org', orgModelInit);
  registerModel('Metric', metricModelInit);
  registerModel('Product', productModelInit);
  registerModel('Variant', variantModelInit);
  registerModel('Bundle', bundleModelInit);
  registerModel('ConfigurableProduct', configurableProductModelInit);
  registerModel('DigitalProduct', digitalProductModelInit);
  registerModel('Lifecycle', lifecycleModelInit);
  registerModel('Approval', approvalModelInit);
  registerModel('Publishing', publishingModelInit);
  registerModel('Catalog', catalogModelInit);
  registerModel('Categorie', categorieModelInit);
  registerModel('Brand', brandModelInit);
  registerModel('Attribute', attributeModelInit);
  registerModel('Media', mediaModelInit);
  registerModel('Pricing', pricingModelInit);
  registerModel('Inventory', inventoryModelInit);
  registerModel('Supplier', supplierModelInit);
  registerModel('Localization', localizationModelInit);
  registerModel('Workflow', workflowModelInit);
  registerModel('Integration', integrationModelInit);
  registerModel('Channel', channelModelInit);
  registerModel('Import', importModelInit);
  registerModel('Export', exportModelInit);
  registerModel('Notification', notificationModelInit);
  registerModel('Report', reportModelInit);
  registerModel('Setting', settingModelInit);
  registerModel('AuditLog', auditLogModelInit);
  registerModel('Family', familyModelInit);
  registerModel('AssetType', assetTypeModelInit);
  registerModel('AssetFamily', assetFamilyModelInit);
  registerModel('Asset', assetModelInit);
  registerModel('Unit', unitModelInit);
  associateModels();
};

export { models, sequelize };
