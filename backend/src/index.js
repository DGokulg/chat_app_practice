import dns from "node:dns"

dns.setServers(["8.8.8.8", "8.8.4.4"])


import "dotenv/config"
import cookieParser from "cookie-parser"
import express from "express"
import authRoute from "./routes/auth.route.js"
import messageRoute from "./routes/message.route.js"
import { connectDb } from "./lib/db.js"

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRoute)
app.use("/api/message",messageRoute)

app.listen(5001,async ()=>{
    await connectDb()
    console.log("server is running")
})