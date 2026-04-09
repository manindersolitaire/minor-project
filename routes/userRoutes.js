import express from 'express'
import { getAllUsers, loginController, registerController } from '../controllers/userController.js'

// Router object
const userRouter =  express.Router()

// GET ALL USERS || GET
userRouter.get('/all-users', getAllUsers)

// CREATE USER || POST
userRouter.post('/register', registerController)

// LOGIN USER || POST
userRouter.post('/login', loginController)

export default userRouter