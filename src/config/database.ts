import mongoose from "mongoose";

export class MongoDBClient {
	static async connectDB() {
		try {
			const dbUrl =
				process.env.MONGODB_URI + "/" + process.env.MONGODB_DB_NAME;
			const conn = await mongoose.connect(dbUrl);
			console.log(`MongoDB connected: ${conn.connection.host}`);
		} catch (error) {
			console.error(`MongoDB connection error: ${error.message}`);
			process.exit(1);
		}
	}
}
