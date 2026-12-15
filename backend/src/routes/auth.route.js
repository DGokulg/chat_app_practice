import express from "express"
import { login, logout, signup, updateProfile } from "../controllers/auth.controller.js"
import { protectRoute } from "../middleware/auth.middleware.js"


const router = express.Router()
router.get("/",(req,res)=>{
    res.status(200).json({
        message : "hii"
    })
})

router.post("/signup",signup)
router.post("/login",login)
router.post("/logout",logout)

router.get("/updateprofile",protectRoute,updateProfile)


export default router