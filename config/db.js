import mongoose from 'mongoose'

export const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`MONGODB connected Successfully`.bgGreen.white)
    } catch (error) {
        console.log(`MONGODB Connection ERROR : ${error}`.bgRed.white)
    }
}