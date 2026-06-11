import {UserServices} from './user.service.js'
import {catchAsync, AppError} from '../../errors/indexError.js'
import {validateRegister, validateUpdate} from './user.schema.js'
import User from './user.model.js'

const userService = new UserServices()

export const findAllUsers = catchAsync(async(req, res, next) => {
    const users = await userService.findAllUsers()

    return res.status(200).json(users)
})

export const findOneUser = catchAsync(async(req, res, next) => {
    const {id} = req.params

    const user = await userService.findOneById(id)

    if(!user){
        return next(new AppError('El id del usuario no se encontró por que jaja', 404))
    }

    return res.status(200).json(user)
})

export const findUserByEmail = catchAsync(async(req, res, next) => {
    const {email} = req.params

    const userEmail = await userService.findUserByEmail(email)

    if(!userEmail) {
        return next(new AppError('User email not found', 404))
    }

    return res.status(200).json(userEmail)
})

// export const findUserByName = catchAsync(async(req, res, next) => {
//     const {name} = req.params
    
//     const userName = await userService.findUserByName(name)

//     if(!userName){
//         return next(new AppError('User name not found', 404))
//     }

//     return res.status(200).json(userName)
// })

export const createUser = catchAsync(async(req, res, next) => {
    const {hasError, errorMessages, userData} = validateRegister(req.body)

    if(hasError) {
        return res.status(422).json({
            status: 'error',
            messages: errorMessages
        })
    }

    const user = await userService.createUser(userData)

    return res.status(201).json(user)
})

export const updateUser = catchAsync(async(req, res, next) => {
    const {id} = req.params

    const user = await userService.findOneById(id)

    if(!user) {
        return next(new AppError('User not found', 404))
    }

    const {hasError, errorMessages, userData} = validateUpdate(req.body)

    if(hasError) {
        return res.status(422).json({
            status: 'error',
            messages: errorMessages
        })
    }

    const updateUser = await userService.updateUser(user, userData)

    return res.status(200).json(updateUser)
})

export const deleteUser = catchAsync(async(req, res, next) => {
    const {id} = req.params

    const user = await userService.findOneById(id)

    if(!user) {
        return next(new AppError('User not found', 404))
    }

    await userService.deleteUser(user)

    return res.status(200).json({
        message: 'The user has been successfully deleted'
    })
})