import mongoose from "mongoose"

 const connectDB = async()=> {
    try{
       await mongoose.connect(process.env.MONGO_URI)
        console.log("database connected sucessfully")
    }catch(error) {
        console.error("Error in database connection")
    }
}
export default connectDB
