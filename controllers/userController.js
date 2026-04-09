import userModel from "../models/userModel.js"
import bcrypt from 'bcrypt'
// GET ALL USERS
export const getAllUsers = async (req,res) => {
    try {
        const users =  await userModel.find({})
        return res.status(200).send({
            userCount : users.length,
            success: true,
            message : 'All users data',
            users
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message : 'Error in getallusers Controller',
            success : false,
            error
        })
    }
}

// CREATE USERS
export const registerController = async (req,res) => {
    try {
       let {username, email , password}  = req.body
        // validation

        if(!username || !email || !password){
            return res.status(400).send({
                success: false,
                message : 'Please fill all fields'
            })
        }

        // existing user
        const existingUser =  await userModel.findOne({email})
        if(existingUser){
            return res.status(400).send({
                success: false,
                message : 'User Already exist'
            })
        }
        let hashedPassword =  await bcrypt.hash(password, 10)
        password =  hashedPassword

        // save new user
        const user =  new userModel({username, email, password : hashedPassword})
        await user.save()

        return res.status(201).send({ 
            success: true,
            message : 'New user Created',
            user
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message : 'Error in Register Controller',
            success : false,
            error
        })
    }
}

// LOGIN USER

export const loginController = async (req,res) => {
    try {
       let {email , password}  = req.body
        // validation

        if( !email || !password){
            return res.status(400).send({
                success: false,
                message : 'Please fill all fields'
            })
        }

        
        const user =  await userModel.findOne({email})
        if(!user){
            return res.status(400).send({
                success: false,
                message : 'User not registered'
            })
        }
        // password
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).send({
                success: false,
                message : 'Invaild username or password'
            })
        }

        return res.status(201).send({ 
            success: true,
            message : 'Login Successfully',
            user
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message : 'Error in login Controller',
            success : false,
            error
        })
    }
}



