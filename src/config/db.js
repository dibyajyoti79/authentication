import mongoose from "mongoose";
import config from "./config.js";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.MONGO_URI);
    console.log("DB connected to host:", conn.connection.host);
  } catch (error) {
    console.log("Failed to connect to DB:", error);
    process.exit(1);
  }
};

export default connectDB;
