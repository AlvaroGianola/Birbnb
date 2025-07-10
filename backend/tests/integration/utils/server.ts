// tests/utils/buildTestApp.ts
import express from "express";
import { Server } from "../../../src/server";
import { ReservaController } from "../../../src/controllers/reservaController";
import { ReservaService } from "../../../src/services/reservaService";
import { ReservaRepository } from "../../../src/models/repositories/reservaRepository";
import { AlojamientoService } from "../../../src/services/alojamientoService";
import { NotificacionService } from "../../../src/services/notificacionService";
import { AlojamientoRepository } from "../../../src/models/repositories/alojamientoRepository";
import { NotificacionRepository } from "../../../src/models/repositories/notificacionRepository";
import { UsuarioService } from "../../../src/services/usuarioService";
import { UsuarioRepository } from "../../../src/models/repositories/usuarioRepository";

async function mockJwtCheck(req, res, next) {
	req.auth = {
		payload: {
			sub: "hola"
		}
	}
	next();
}

// Aquí podés pasar tus propios mocks si querés testear edge cases.
export function buildTestApp() {
	const app = express();
	const server = new Server(app, 3000, mockJwtCheck);

	// Creamos los mocks (pueden venir por parámetro si querés más control)
	const usuarioRepository = new UsuarioRepository();
	const usuarioService = new UsuarioService(usuarioRepository);
	const reservaRepository = new ReservaRepository();
	const alojamientoRepository = new AlojamientoRepository();
	const notificacionRepository = new NotificacionRepository();
	const alojamientoService = new AlojamientoService(alojamientoRepository);
	const notificacionService = new NotificacionService(notificacionRepository);
	const reservaService = new ReservaService(
		reservaRepository,
		alojamientoService,
		notificacionService,
		usuarioService
	);
	const reservaController = new ReservaController(reservaService);

	server.setController(ReservaController, reservaController);

	server.configureRoutes();

	return server.app; // ← esto es lo que usás en supertest
}

// Se usa en notificacion.itegration.test.ts ya que quiero mockear el repositorio de notificacion
export function buildTestServer() {
	const app = express();
	const server = new Server(app, 3000, mockJwtCheck);
	return server;
}
