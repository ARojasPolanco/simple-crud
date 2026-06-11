import { DataTypes, UUIDV4 } from "sequelize";
import {sequelize} from '../../config/database/database.js'
import { encryptedPassword } from "../../config/plugins/encrypted-password.js";

const User = sequelize.define(
    "users",
    {
        id: {
            primaryKey: true,
            allowNull: false,
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            field: 'user_id',
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastname:{
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        isDeleted: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false,
        }
    },{
        hooks: {
            beforeCreate: async (user) => {
                user.password = await encryptedPassword(user.password)
            },
        }
    }
)

export default User;