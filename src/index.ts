import dotenv from "dotenv";
dotenv.config();

import { ReservaController } from "./controllers/reservaController.js";
import { ReservaRepository } from "./models/repositories/reservaRepository.js";
import { Server } from "./server.js";
import express from "express";
import { ReservaService } from "./services/reservaService.js";
import { MongoDBClient } from "./config/database.js";
import { AlojamientoController } from "controllers/alojamientoController.js";
import { AlojamientoRepository } from "models/repositories/alojamientoRepository.js";
import { AlojamientoService } from "services/alojamientoService.js";

async function main() {
	await MongoDBClient.connectDB();

	const app = express();
	const port: number = parseInt(process.env.SERVER_PORT || "3000");
	const server = new Server(app, port);

	// Configuración de dependencias
	const reservaRepo = new ReservaRepository();
	const reservaService = new ReservaService(reservaRepo);
	const reservaController = new ReservaController(reservaService);

	const alojamientoRepo = new AlojamientoRepository();
	const alojamientoService = new AlojamientoService(alojamientoRepo);
	const alojamientoController = new AlojamientoController(alojamientoService);

	// Registro del controlador en el servidor
	server.setController(ReservaController, reservaController);
	server.setController(AlojamientoController, alojamientoController);

	// Configuración de rutas y lanzamiento
	server.configureRoutes();
	server.launch();
}
main().catch((error) => {
	console.error("Error en la inicialización de la aplicación:", error);
});
