import cloudinary from "../lib/cloudinary.js"
import Message from "../models/message.model.js"
import User from "../models/user.model.js"

export const getUsersForSidebar = async (req,res) =>{
    try {
        const userId = req.user._id
        const filteredUsers = await User.find({_id : {$ne:userId}}).select("-password")
        res.status(200).json(filteredUsers)
    } catch (e) {
        res.status(500).json({message : "Internal server error"})
    }
} 

export const getMessages = async (req,res) =>{
    try {
        const senderId = req.user._id
        const {id : receiverId} = req.params

        const messages = await Message.find({
            $or :[
                {senderId : senderId ,receiverId : receiverId},
                {senderId : receiverId,receiverId : senderId}
            ]
        })

        res.status(200).json(messages)
    } catch (e) {
        res.status(500).json({message : "Internal server error"})
    }
}

export const sendMessage = async(req,res) =>{
    try {
        const senderId = req.user._id
        const {id : receiverId} = req.params
        const {text,image} = req.body
        let imageUrl
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image)
            imageUrl = uploadResponse.secure_url
        }
        
        const newMessage = new Message(
            {
                senderId,
                receiverId,
                text,
                image : imageUrl
            }
        )
        await newMessage.save()

        //todo : real-time chat with socket io


        res.status(200).json(newMessage)
    } catch (e) {
        res.status(500).json({
            message : "Internal server error"
        })
    }
}