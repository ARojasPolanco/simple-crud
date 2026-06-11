import User from "./user.model.js";
import { Op } from "sequelize";


export class UserServices {

    async createUser(data) {
        return await User.create(data)
    }

    async findAllUsers() {
        return await User.findAll({
            where: {
                isDeleted: false
            }
        })
    }

    async findOneById(id) {
        return await User.findOne({
            where: {
                id,
                isDeleted: false
            }
        })
    }

    async updateUser(user, data) {
        return await user.update(data)
    }

    async deleteUser(user){
        return await user.update({
            isDeleted: true
        })
    }

    async findUserByEmail(email){
        return await User.findOne({
            where: {
                email,
                isDeleted: false
            }
        })
    }

    // async findUserByName(name){
    //     return await User.findOne({
    //         where: {
    //             name: {
    //                 [Op.iLike]: `%${name}%`
    //             },
    //             isDeleted: false
    //         }
    //     })
    // }
}