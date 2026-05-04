import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";

const startServer = async () => {
  try {
    await connectDB();
    app.listen(8000, () => {
      console.log("Server is running on port 8000");
    });
  } catch (error) {
    console.error("Startup error:", error);
    process.exit(1);
  }
};

startServer();
