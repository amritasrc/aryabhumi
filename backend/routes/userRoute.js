import express from 'express'
import { loginUser, registerUser, adminLogin, getProfile } from '../controllers/userController.js'
import userAuth from '../middleware/userAuth.js'

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.post('/admin', adminLogin);
userRouter.get('/profile', userAuth, getProfile);

export default userRouter