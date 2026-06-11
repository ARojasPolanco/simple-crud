import express from 'express'
import {
    findAllUsers,
    findOneUser,
    findUserByEmail,
    createUser,
    updateUser,
    deleteUser
} from './user.controller.js'

export const router = express.Router()

router.route('/register')
    .post(createUser)

router.route('/')
    .get(findAllUsers)

    router.get('/email/:email', findUserByEmail)


router.route('/:id')
    .get(findOneUser)
    .patch(updateUser)
    .delete(deleteUser)
