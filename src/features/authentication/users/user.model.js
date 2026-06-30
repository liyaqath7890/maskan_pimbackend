import { Model, DataTypes } from 'sequelize';
import bcrypt from 'bcrypt';

export class User extends Model {
  static associate(models) {}
  async validatePassword(password) {
      return await bcrypt.compare(password, this.password_hash);
  }
}

export default (sequelize) => {
  User.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tenant_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    phone: {
        type: DataTypes.STRING(20)
    },
    password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    user_code: {
        type: DataTypes.STRING(50)
    },
    user_name: {
        type: DataTypes.STRING(100)
    },
    profile_picture: {
        type: DataTypes.STRING(255)
    },
    last_login_at: {
        type: DataTypes.DATE
    },
    status: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    created_by: {
        type: DataTypes.INTEGER
    },
    updated_by: {
        type: DataTypes.INTEGER
    },
    user_type: {
        type: DataTypes.STRING,
        get() {
            return this.tenant_id ? 'tenant' : 'platform';
        }
    }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    hooks: {
        beforeCreate: async (user) => {
            if (user.password_hash) {
                const salt = await bcrypt.genSalt(10);
                user.password_hash = await bcrypt.hash(user.password_hash, salt);
            }
        },
        beforeUpdate: async (user) => {
            if (user.changed('password_hash')) {
                const salt = await bcrypt.genSalt(10);
                user.password_hash = await bcrypt.hash(user.password_hash, salt);
            }
        }
    }
  });

  return User;
};
