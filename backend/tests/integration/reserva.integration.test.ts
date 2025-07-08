import request from "supertest";
import { buildTestServer } from "./utils/server";
import { describe, expect, jest, test, beforeEach } from "@jest/globals";
import { Usuario, TipoUsuario } from "../../src/models/entities/Usuario";
import { Alojamiento, Moneda } from "../../src/models/entities/Alojamiento";
import { Pais } from "../../src/models/entities/Pais";
import { Ciudad } from "../../src/models/entities/Ciudad";
import { Direccion } from "../../src/models/entities/Direccion";
import { EstadoReserva, Reserva } from "../../src/models/entities/Reserva";
import { RangoFechas } from "../../src/models/entities/RangoFechas";
import { ReservaService } from "../../src/services/reservaService";
import { ReservaRepository } from "../../src/models/repositories/reservaRepository";
import { ReservaController } from "../../src/controllers/reservaController";
import {
	FactoryNotificacion,
	Notificacion
} from "../../src/models/entities/Notificacion";
import { NotificacionService } from "../../src/services/notificacionService";
import { UsuarioService } from "../../src/services/usuarioService";
import { UsuarioRepository } from "../../src/models/repositories/usuarioRepository";
import { NotificacionRepository } from "../../src/models/repositories/notificacionRepository";
import { NotificacionController } from "../../src/controllers/notificacionController";
import { ObjectId } from "mongodb";
import { AlojamientoService } from "../../src/services/alojamientoService";
import { AlojamientoRepository } from "../../src/models/repositories/alojamientoRepository";
import { AlojamientoController } from "../../src/controllers/alojamientoController";
import { registerAlojamientoRoutes } from "../../src/routes/alojamientoRoutes";
import { registerNotificacionRoutes } from "../../src/routes/notificacionRoutes";
import express from "express";
import { registerReservaRoutes } from "../../src/routes/reservaRoutes";

const server = buildTestServer();

const anfitrion = new Usuario("Gaspar", "gaspi845", TipoUsuario.ANFITRION);
anfitrion.id = "000000000000000000000100";

const alojamiento = new Alojamiento(
	anfitrion,
	"Casa de Gaspi",
	"Casa de Gaspar",
	200,
	Moneda.DOLAR_USA,
	140000,
	200000,
	new Direccion(
		"Calle Falsa",
		123,
		new Ciudad("Buenos Aires", new Pais("Argentina")),
		-34,
		-58.3816
	),
	4,
);
alojamiento.id = "000000000000000000000010";

const huespedJuan = new Usuario("Juan", "juan@gmail.com", TipoUsuario.HUESPED);
huespedJuan.id = "000000000000000000001000";

const reserva = new Reserva(
	huespedJuan,
	2,
	alojamiento,
	new RangoFechas(new Date("2025-10-01"), new Date("2025-10-05")),
	EstadoReserva.PENDIENTE
);

const notificacionDeJuan = FactoryNotificacion.crearSegunReserva(
	reserva,
	"me pintooo"
);
notificacionDeJuan.id = new ObjectId("000000000000000000000001");

const notificacionLeidaDeJuan = FactoryNotificacion.crearSegunReserva(
	reserva,
	""
);
notificacionLeidaDeJuan.leida = true;

const usuarioRepositoryMock: jest.Mocked<UsuarioRepository> = {
	findById: jest
		.fn<(id) => Promise<Usuario>>()
		.mockResolvedValue(huespedJuan),
	findByName: jest
		.fn<(username) => Promise<Usuario | null>>()
		.mockResolvedValue(huespedJuan),
	save: jest
		.fn<(usuario) => Promise<Usuario>>()
		.mockResolvedValue(huespedJuan),
	borrar: jest
		.fn<(usuario) => Promise<Usuario>>()
		.mockResolvedValue(huespedJuan),
	update: jest
		.fn<(usuario) => Promise<Usuario>>()
		.mockResolvedValue(huespedJuan),

	findAll: jest
		.fn<() => Promise<Usuario[]>>()
		.mockResolvedValue([huespedJuan]),
	model: null
};

const usuarioService = new UsuarioService(
	usuarioRepositoryMock
);

const notificacionRepository: jest.Mocked<NotificacionRepository> = {
	findById: jest
		.fn<(id) => Promise<Notificacion>>()
		.mockResolvedValue(notificacionDeJuan),
	findAll: jest
		.fn<(filter) => Promise<Notificacion[]>>()
		.mockImplementation((filter) => {
			let notificaciones: Notificacion[] = [];

			if (filter.leida === null || filter.leida === undefined) {
				notificaciones = [notificacionDeJuan, notificacionLeidaDeJuan];
			}

			const leidaStr = String(filter.leida).toLowerCase();

			if (filter.leida === true || leidaStr === "true") {
				notificaciones = [notificacionLeidaDeJuan];
			}

			if (filter.leida === false || leidaStr === "false") {
				notificaciones = [notificacionDeJuan];
			}

			return Promise.resolve(notificaciones);
		}),
	save: jest
		.fn<(id) => Promise<Notificacion>>()
		.mockResolvedValue(notificacionDeJuan),
	model: null
};

const notificacionService = new NotificacionService(notificacionRepository);
const notificationController = new NotificacionController(notificacionService);

const alojamientoRepositoryMock: jest.Mocked<AlojamientoRepository> = {
	findByName: jest
		.fn<(nombre) => Promise<Alojamiento | null>>()
		.mockResolvedValue(alojamiento),
	findAll: jest
		.fn<(filter) => Promise<Alojamiento[]>>()
		.mockResolvedValue([alojamiento]),
	findById: jest
		.fn<(id) => Promise<Alojamiento>>()
		.mockResolvedValue(alojamiento),
	save: jest
		.fn<(alojamiento) => Promise<Alojamiento>>()
		.mockResolvedValue(alojamiento),
	deleteById: jest
		.fn<(alojamiento) => Promise<boolean>>()
		.mockResolvedValue(true),
	model: null
};

const alojamientoService = new AlojamientoService(alojamientoRepositoryMock);

const alojamientoController = new AlojamientoController(alojamientoService);

server.setController(ReservaController, alojamientoController);

// Mockeo del repository de reserva
const reservaRepository: jest.Mocked<ReservaRepository> = {
	findById: jest.fn<(id) => Promise<Reserva>>().mockResolvedValue(reserva),
	create: jest
		.fn<(reserva: Reserva) => Promise<Reserva>>()
		.mockResolvedValue(reserva),
	cancel: jest
		.fn<(reserva: Reserva) => Promise<Reserva>>()
		.mockResolvedValue(reserva),
	update: jest
		.fn<(reserva: Reserva) => Promise<Reserva>>()
		.mockResolvedValue(reserva),
	findByUsuario: jest
		.fn<(id) => Promise<Reserva[]>>()
		.mockResolvedValue([reserva]),
	model: null
};

const reservaService = new ReservaService(
	reservaRepository,
	alojamientoService,
	notificacionService,
	usuarioService
);
const reservaController = new ReservaController(reservaService);

server.setController(ReservaController, reservaController);
server.setController(AlojamientoController, alojamientoController);

server.app.use(express.json()); // Aseguramos que el body-parser esté configurado
registerAlojamientoRoutes(server.app, server.getController.bind(server));
registerNotificacionRoutes(server.app, server.getController.bind(server));
registerReservaRoutes(server.app, server.getController.bind(server));

describe("Tests de integración para /reservas", () => {
	test("GET /reservas/:id devuelve una reserva por ID", async () => {
		const reserva = await request(server.app).get(
			"/reservas/Casa de Gaspi"
		);

		const id = reserva.body.id;
		const response = await request(server.app).get(
			"/reservas/" + id
		);
		expect(response.status).toBe(200);
		expect(response.body.id).toBe(id);
		expect(reservaRepository.findById).toHaveBeenCalled();

	});

	test("POST /reservas crea una reserva", async () => {
		const response = await request(server.app)
			.post("/reservas")
			.send({
				idHuesped: "000000000000000000001000",
				idAlojamiento: "000000000000000000000010",
				rangoFechas: {
					fechaInicio: "2025-10-01",
					fechaFin: "2025-10-05"
				},
				cantHuespedes: 2,
				motivo: "Reserva de prueba"
			});

		expect(response.status).toBe(201);
		expect(reservaRepository.create).toHaveBeenCalled();
	});

	test("PUT /reservas/:id modifica una reserva", async () => {
		const response = await request(server.app)
			.put("/reservas/000000000000000000000003")
			.send({
				idHuesped: "000000000000000000001000",
				idAlojamiento: "000000000000000000000010",
				rangoFechas: {
					fechaInicio: "2025-10-01",
					fechaFin: "2025-10-05"
				},
				cantHuespedes: 2,
				motivo: "Modificación de prueba"
			});
		expect(response.status).toBe(200);
		expect(reservaRepository.update).toHaveBeenCalled();
	});

	test("DELETE /reservas/:id elimina una reserva", async () => {
		const response = await request(server.app).delete(
			"/reservas/000000000000000000000003"
		).send({
			motivo: "Me arrepentí"
		});

		expect(response.status).toBe(200);
		expect(reservaRepository.cancel).toHaveBeenCalled();
	});

	test("GET /reservas/usuario/:id devuelve reservas de un usuario", async () => {
		const response = await request(server.app).get(
			"/reservas/usuario/000000000000000000000002"
		);

		expect(response.status).toBe(200);
		expect(response.body).toHaveLength(1);
	});
});
