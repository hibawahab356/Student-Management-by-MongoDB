import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

const dbConnection = process.env.MONGO_URL

const connectDB = async()=>{
  try{
    await mongoose.connect()
    console.log("MongoDB connected successfully");

    
  }catch(error){
    console.log("MongoDB connected failed ", error.message );
    
  }
}





export default connectDB