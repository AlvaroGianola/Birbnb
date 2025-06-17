import dotenv from "dotenv";
dotenv.config();
import { MongoDBClient } from "src/config/database";

import { plantarAlojamientoSeeds } from "./seederAlojamiento";

async function seed() {
	await MongoDBClient.connectDB();

	await plantarAlojamientoSeeds();
}

seed();
