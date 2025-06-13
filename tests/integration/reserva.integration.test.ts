import request from "supertest";
import { buildTestServer } from "./utils/server.js";
import { describe, expect, jest, test, beforeEach } from "@jest/globals";
import { Usuario, TipoUsuario } from "../../src/models/entities/Usuario.js";
import { Alojamiento, Moneda } from "../../src/models/entities/Alojamiento.js";
import { Pais } from "../../src/models/entities/Pais.js";
import { Ciudad } from "../../src/models/entities/Ciudad.js";
import { Direccion } from "../../src/models/entities/Direccion.js";
import { EstadoReserva, Reserva } from "../../src/models/entities/Reserva.js";
import { RangoFechas } from "../../src/models/entities/RangoFechas.js";
import { ReservaService } from "../../src/services/reservaService.js";
import { ReservaRepository } from "../../src/models/repositories/reservaRepository.js";
import { ReservaController } from "../../src/controllers/reservaController.js";
import {
	FactoryNotificacion,
	Notificacion
} from "../../src/models/entities/Notificacion.js";
import { NotificacionService } from "../../src/services/notificacionService.js";
import { NotificacionRepository } from "../../src/models/repositories/notificacionRepository.js";
import { NotificacionController } from "../../src/controllers/notificacionController.js";
import { ObjectId } from "mongodb";
import { AlojamientoService } from "../../src/services/alojamientoService.js";
import { AlojamientoRepository } from "../../src/models/repositories/alojamientoRepository.js";
import { AlojamientoController } from "../../src/controllers/alojamientoController.js";
import { registerAlojamientoRoutes } from "../../src/routes/alojamientoRoutes.js";
import { registerNotificacionRoutes } from "../../src/routes/notificacionRoutes.js";
import express from "express";
import { registerReservaRoutes } from "../../src/routes/reservaRoutes.js";

const server = buildTestServer();

const pais = new Pais("Argentina");
const ciudad = new Ciudad("Buenos Aires", pais);
const direccion = new Direccion("Calle Falsa", 123, ciudad, -34, -58.3816);
const anfitrion = new Usuario(
	"Gaspar",
	"gaspi845",
	TipoUsuario.ANFITRION,
	new ObjectId()
);
const alojamiento = new Alojamiento(
	anfitrion,
	"Casa de Gaspi",
	"Casa de Gaspar",
	200,
	Moneda.DOLAR_USA,
	"14:00",
	"12:00",
	direccion,
	4,
	new ObjectId()
);

const rangoFechas1 = new RangoFechas(
	new Date("2025-10-01"),
	new Date("2025-10-05")
);

const usuario = new Usuario(
	"Juan",
	"juan@gmail.com",
	TipoUsuario.HUESPED,
	new ObjectId("000000000000000000000002")
);

const rangoFechas = new RangoFechas(
	new Date("2025-10-01"),
	new Date("2025-10-05")
);

const reserva1 = new Reserva(
	usuario,
	2,
	alojamiento,
	rangoFechas,
	EstadoReserva.PENDIENTE,
	200,
	new ObjectId("000000000000000000000003")
);
const usuarioJuan = new Usuario(
	"Juan",
	"juan@gmail.com",
	TipoUsuario.HUESPED,
	new ObjectId("000000000000000000000002")
);

const reserva = new Reserva(
	usuarioJuan,
	2,
	alojamiento,
	rangoFechas1,
	EstadoReserva.PENDIENTE,
	200,
	new ObjectId()
);

const notificacionDeJuan = FactoryNotificacion.crearSegunReserva(reserva, "");
notificacionDeJuan.id = new ObjectId("000000000000000000000001");

const notificacionLeidaDeJuan = FactoryNotificacion.crearSegunReserva(
	reserva,
	""
);
notificacionLeidaDeJuan.leida = true;

const notificacionRepository: jest.Mocked<NotificacionRepository> = {
	findById: jest.fn<(id: any) => Promise<Notificacion>>((id) => {
		return Promise.resolve(notificacionDeJuan);
	}),
	findAll: jest.fn<(filters: any) => Promise<Notificacion[]>>((filter) => {
		let notificaciones: Notificacion[] = []; // Default a lista vacía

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
	save: jest.fn<(id: any) => Promise<Notificacion>>((id) => {
		return Promise.resolve(notificacionDeJuan);
	}),
	model: {}
};

const notificacionService = new NotificacionService(notificacionRepository);
const notificationController = new NotificacionController(notificacionService);

const alojamientoRepository: jest.Mocked<AlojamientoRepository> = {
	findAll: jest.fn<(filter: any) => Promise<Alojamiento[]>>((filter) => {
		return Promise.resolve([alojamiento]);
	}),
	save: jest.fn<(alojamiento: any) => Promise<Alojamiento>>((alojamiento) => {
		return Promise.resolve(alojamiento);
	}),
	deleteById: jest.fn<(alojamiento: any) => Promise<boolean>>(
		(alojamiento) => {
			return Promise.resolve(true);
		}
	),
	model: {} // si no se usa, lo dejamos como objeto vacío
};

const alojamientoService = new AlojamientoService(alojamientoRepository);
const alojamientoController = new ReservaController(alojamientoService);

server.setController(ReservaController, alojamientoController);

// Mockeo del repository de reserva
const reservaRepository: jest.Mocked<ReservaRepository> = {
	findById: jest.fn<(id: any) => Promise<Reserva>>((id) => {
		return Promise.resolve(reserva1);
	}),
	create: jest.fn<(reserva: any) => Promise<Reserva>>((reserva) => {
		return Promise.resolve(reserva1);
	}),
	delete: jest.fn<(reserva: any) => Promise<Reserva>>((reserva) => {
		return Promise.resolve(reserva1);
	}),
	update: jest.fn<(reserva: any) => Promise<Reserva>>((reserva) => {
		return Promise.resolve(reserva1);
	}),
	findByUsuario: jest.fn<(id: any) => Promise<Reserva[]>>((id) => {
		return Promise.resolve([reserva1]);
	}),
	model: {} // si no se usa, lo dejamos como objeto vacío
};

const reservaService = new ReservaService(
	reservaRepository,
	alojamientoService,
	notificacionService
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
		const response = await request(server.app).get(
			"/reservas/000000000000000000000003"
		);

		expect(response.status).toBe(200);
		expect(response.body.id).toBe("000000000000000000000003");
		expect(reservaRepository.findById).toHaveBeenCalledWith(
			"000000000000000000000003"
		);
	});

	test("POST /reservas crea una reserva", async () => {
		const response = await request(server.app)
			.post("/reservas")
			.send({ reserva: reserva1 });

		expect(response.status).toBe(200);
		expect(reservaRepository.create).toHaveBeenCalled();
	});

	test("PUT /reservas/:id modifica una reserva", async () => {
		const response = await request(server.app)
			.put("/reservas/000000000000000000000003")
			.send({ reserva: reserva1 });

		expect(response.status).toBe(200);
		expect(reservaRepository.update).toHaveBeenCalled();
	});

	test("DELETE /reservas/:id elimina una reserva", async () => {
		const response = await request(server.app).delete(
			"/reservas/000000000000000000000003"
		);

		expect(response.status).toBe(200);
		expect(reservaRepository.delete).toHaveBeenCalled();
	});

	test("GET /reservas/usuario/:id devuelve reservas de un usuario", async () => {
		const response = await request(server.app).get(
			"/reservas/usuario/000000000000000000000002"
		);

		expect(response.status).toBe(200);
		expect(response.body).toHaveLength(1);
	});
});
