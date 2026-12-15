import jwt from "jsonwebtoken"
import User from "../models/user.model.js"

export const protectRoute = async (req,res,next) =>{
    // console.log(req.cookies.jwt)
    const token = req.cookies?.jwt
    if (!token) {
    return res.status(401).json({
        message: "No token provided"
    })
    }
    console.log(token)
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded)
        if(!decoded){
            return res.status(401).json({"message" : "Unauthorized access"})
        }
        const user = await User.findById(decoded.userId).select("-password")
        if(!user){
            return res.status(404).json({"message":"user not found"})
        }
        req.user = user
        
        next()          
    }
    catch(e){
        res.status(500).json({message : "Internal Server Error!"})
    }
}