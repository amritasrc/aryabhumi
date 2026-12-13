import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

// Verifies a customer JWT and attaches the matching user to the request.
const userAuth = async (req, res, next) => {
    try {
        const { token } = req.headers

        if (!token) {
            return res.json({ success: false, message: "Not authorized, login again" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.id).select('-password')

        if (!user) {
            return res.json({ success: false, message: "Not authorized, login again" })
        }

        req.user = user
        next()
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Not authorized, login again", error: error.message })
    }
}

export default userAuth
