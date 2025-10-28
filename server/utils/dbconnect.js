import mongoose from "mongoose";
async function connectDB() {
  try{
    await mongoose.connect('mongodb+srv://nooreinfatima:neha%402004@cluster0.ic38xbf.mongodb.net/disasterai');
    console.log('✅ MongoDB connected successfully');
  }
  catch(error){
    console.log(error)
  }
}

// connectDB()

export default connectDB;