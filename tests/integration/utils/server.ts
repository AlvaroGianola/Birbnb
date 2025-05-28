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

// Aquí podés pasar tus propios mocks si querés testear edge cases.
export function buildTestApp() {
	const app = express();
	const server = new Server(app);

	// Creamos los mocks (pueden venir por parámetro si querés más control)
	const reservaRepository = new ReservaRepository();
	const alojamientoRepository = new AlojamientoRepository();
	const notificacionRepository = new NotificacionRepository();
	const alojamientoService = new AlojamientoService(alojamientoRepository);
	const notificacionService = new NotificacionService(notificacionRepository);
	const reservaService = new ReservaService(
		reservaRepository,
		alojamientoService,
		notificacionService
	);
	const reservaController = new ReservaController(reservaService);

	// Inyectamos el controller al server
	server.setController(ReservaController, reservaController);
	server.configureRoutes(); // Importante: registrar las rutas

	return server.app; // ← esto es lo que usás en supertest
}

// Se usa en notificacion.itegration.test.ts ya que quiero mockear el repositorio de notificacion
export function buildTestServer() {
  const server = new Server(express())
  return server
}