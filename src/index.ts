import dotenv from "dotenv";
dotenv.config();

import { ReservaController } from "./controllers/reservaController.js";
import { ReservaRepository } from "./models/repositories/reservaRepository.js";
import { Server } from "./server.js";
import express from "express";
import { ReservaService } from "./services/reservaService.js";
import { MongoDBClient } from "./config/database.js";

async function main() {
	await MongoDBClient.connectDB();

	const app = express();
	const port: number = parseInt(process.env.SERVER_PORT || "3000");
	const server = new Server(app, port);

	// Configuración de dependencias
	const reservaRepo = new ReservaRepository();
	const reservaService = new ReservaService(reservaRepo);
	const reservaController = new ReservaController(reservaService);

	// Registro del controlador en el servidor
	server.setController(ReservaController, reservaController);

	// Configuración de rutas y lanzamiento
	server.configureRoutes();
	server.launch();
}
main().catch((error) => {
	console.error("Error en la inicialización de la aplicación:", error);
});
