import mongoose from "mongoose";

export const connectDb = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb connected");
  } catch (error) {
    console.log("MongoDB connection error:", error);
    throw new Error("Failed to connect to MongoDB");
  }
};
