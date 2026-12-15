import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getMessages, getUsersForSidebar, sendMessage } from "../controllers/message.controller.js";

const router = Router()

router.get("/getUsers",protectRoute,getUsersForSidebar)
router.get("/:id",protectRoute,getMessages)
router.post("/:id",protectRoute,sendMessage)

export default router