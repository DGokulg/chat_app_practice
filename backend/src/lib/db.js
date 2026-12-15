import mongoose from "mongoose"

const connectionString = process.env.MONGO_URI

export const connectDb = async () => {
    try{
        await mongoose.connect(connectionString)
        console.log("connected to db")
    }
    catch(e){
        console.log(e)
    }
}