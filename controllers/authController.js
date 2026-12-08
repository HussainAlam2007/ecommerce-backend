import user from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

export const SignupUser= async(req,res)=> {
    try{
    const{name,email,password} = req.body;

    const exist = await user.findOne({email})

    if(exist) {
        return res.status(400).json({
            message: "Email already registered please login"
        })
    }

    const hashedpassword = await bcrypt.hash(password,10)

  await user.create({name,email,password:hashedpassword})
    res.json({message: "user created successfully" })

}catch(error) {
    console.error("Server error", error)
}
}

export const LoginUser = async(req,res)=> {
    try{
    const {email,password} = req.body;

    const exist= await user.findOne({email});

    if(!exist) {
        return res.status(400).json({
            message: "Email is not registered please Signup before Login"
        })
    }
        const match = await bcrypt.compare(password,exist.password)
        if(!match) {
            return res.status(400).json({message: "Invalid Email and password"})
        }

        const token = jwt.sign({id:exist._id }, process.env.JWT_SECRET,{
            expiresIn: "5d"
        })
        res.json({
            message: "Login Successfully",
            token,
            exist: {
                id: exist._id,
                name: exist.name,
                email: exist.email
            }
        })

    }catch(error) {
        console.error("server error",error)
    }

    }

