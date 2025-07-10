import dotenv from "dotenv";
dotenv.config();

import { ReservaController } from "./controllers/reservaController.js";
import { ReservaRepository } from "./models/repositories/reservaRepository.js";
import { Server } from "./server.js";
import express from "express";
import { ReservaService } from "./services/reservaService.js";
import { MongoDBClient } from "./config/database.js";
import { NotificacionRepository } from "./models/repositories/notificacionRepository.js";
import { NotificacionController } from "./controllers/notificacionController.js";
import { NotificacionService } from "./services/notificacionService.js";

import { AlojamientoController } from "./controllers/alojamientoController.js";
import { AlojamientoRepository } from "./models/repositories/alojamientoRepository.js";
import { AlojamientoService } from "./services/alojamientoService.js";
import { UsuarioRepository } from "./models/repositories/usuarioRepository.js";
import { UsuarioService } from "./services/usuarioService.js";
import { UsuarioController } from "./controllers/usuarioController.js";
import { jwtCheck } from "./middlewares/JwtCheck.js";

async function main() {
	await MongoDBClient.connectDB();

	const app = express();
	const port: number = parseInt(process.env.SERVER_PORT || "3000");
	const server = new Server(app, port, jwtCheck);

	// Configuración de dependencias

	const usuarioRepo = new UsuarioRepository();
	const usuarioService = new UsuarioService(usuarioRepo);
	const usuarioController = new UsuarioController(usuarioService);

	const notificacionRepository = new NotificacionRepository();
	const notificacionService = new NotificacionService(notificacionRepository);
	const notificacionController = new NotificacionController(
		notificacionService, 
		usuarioService
	);
	const alojamientoRepo = new AlojamientoRepository();
	const alojamientoService = new AlojamientoService(alojamientoRepo);
	const alojamientoController = new AlojamientoController(alojamientoService);

	const reservaRepo = new ReservaRepository();
	const reservaService = new ReservaService(
		reservaRepo,
		alojamientoService,
		notificacionService,
		usuarioService
	);
	const reservaController = new ReservaController(reservaService);


	// Registro del controlador en el servidor
	server.setController(ReservaController, reservaController);
	server.setController(NotificacionController, notificacionController);
	server.setController(AlojamientoController, alojamientoController);
	server.setController(UsuarioController, usuarioController)

	// Configuración de rutas y lanzamiento
	server.configureRoutes();
	server.launch();
}
main().catch((error) => {
	console.error("Error en la inicialización de la aplicación:", error);
});
