import express from 'express'
import {router as userRoutes} from '../modules/Users/user.routes.js'

export const router = express.Router()

router.use('/simple-crud', userRoutes)