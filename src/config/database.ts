
import mongoose from "mongoose";


export class MongoDBClient {
  static async connectDB() {
    try {
      const conn = await mongoose.connect(
        process.env.MONGODB_URI + "/" + process.env.MONGODB_DB_NAME ||
        `mongodb://localhost:27017/${process.env.MONGODB_DB_NAME}`
      );
      console.log(`MongoDB connected: ${conn.connection.host}`);
    } catch (error) {
      console.error(`MongoDB connection error: ${error.message}`);
      process.exit(1);
    }
  }
}
