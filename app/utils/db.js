import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn=await mongoose.connect(process.env.MONGODB_URI,{
      dbName: "authDB"
    });
    console.log("Connected to MongoDB",conn.Connection.name);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};