import request from "supertest";
import { buildTestServer } from "./utils/server";
import { describe, expect, jest, test } from "@jest/globals";
import { Usuario, TipoUsuario } from "../../src/models/entities/Usuario";
import { Alojamiento, Moneda } from "../../src/models/entities/Alojamiento";
import { Pais } from "../../src/models/entities/Pais";
import { Ciudad } from "../../src/models/entities/Ciudad";
import { Direccion } from "../../src/models/entities/Direccion";
import {
	FactoryNotificacion,
	Notificacion
} from "../../src/models/entities/Notificacion";
import { EstadoReserva, Reserva } from "../../src/models/entities/Reserva";
import { RangoFechas } from "../../src/models/entities/RangoFechas";
import { NotificacionService } from "../../src/services/notificacionService";
import { NotificacionRepository } from "../../src/models/repositories/notificacionRepository";
import { NotificacionController } from "../../src/controllers/notificacionController";
import { ObjectId } from "mongodb";
import { UsuarioService } from "../../src/services/usuarioService";

import { registerNotificacionRoutes } from "../../src/routes/notificacionRoutes";
import { UsuarioRepository } from "../../src/models/repositories/usuarioRepository";

const server = buildTestServer();

async function mockJwtCheck(req, res, next) {
	req.auth = {
		payload: {
			sub: "hola"
		}
	}
	next();
}

registerNotificacionRoutes(server.app, server.getController.bind(server), mockJwtCheck);

const usuarioJuan = new Usuario(
	"Juan",
	"juan@gmail.com",
	TipoUsuario.HUESPED,
);

const alojamiento = new Alojamiento(
	new Usuario("Gaspar", "gaspi845", TipoUsuario.ANFITRION),
	"Casa de Gaspi",
	"Casa de Gaspar",
	200,
	Moneda.DOLAR_USA,
	"14:00",
	"11:00",
	new Direccion(
		"Calle Falsa",
		123,
		new Ciudad("Buenos Aires", new Pais("Argentina")),
		-34,
		-58.3816
	),
	4,
);

const rangoFechas1 = new RangoFechas(
	new Date("2025-10-01"),
	new Date("2025-10-05")
);

const reserva = new Reserva(
	usuarioJuan,
	2,
	alojamiento,
	rangoFechas1,
	EstadoReserva.CONFIRMADA
);

const notificacionDeJuan = FactoryNotificacion.crearSegunReserva(reserva, "");
notificacionDeJuan.id = new ObjectId("000000000000000000000001");

const notificacionLeidaDeJuan = FactoryNotificacion.crearSegunReserva(
	reserva,
	""
);
notificacionLeidaDeJuan.leida = true;

// Mockeo del repository de notificacion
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

const usuarioRepositoryMock: jest.Mocked<UsuarioRepository> = {
	findById: jest
		.fn<(id) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	findByName: jest
		.fn<(username) => Promise<Usuario | null>>()
		.mockResolvedValue(usuarioJuan),
	findByIdKeycloak: jest
		.fn<(idKeycloak) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	save: jest
		.fn<(usuario) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	borrar: jest
		.fn<(usuario) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	findAll: jest
		.fn<() => Promise<Usuario[]>>()
		.mockResolvedValue([usuarioJuan]),
	model: null
};

const usuarioService = new UsuarioService(usuarioRepositoryMock);

const notificacionService = new NotificacionService(notificacionRepository);
const notificationController = new NotificacionController(notificacionService, usuarioService);
/*
// Mockeo del usuarioService
const usuarioServiceMock: jest.Mocked<UsuarioService> = {
	usuarioRepository: {} as any, // Mock or stub as needed
	findById: jest
		.fn<(id) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	findByName: jest
		.fn<(username) => Promise<Usuario | null>>()
		.mockResolvedValue(usuarioJuan),
	findByIdKeycloak: jest
		.fn<(idKeycloak) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	findOrCreateByKeycloakAuth: jest
		.fn<(keyCloakAuth) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	crearUsuario: jest
		.fn<(body) => Promise<Usuario>>()
		.mockResolvedValue(usuarioJuan),
	findAll: jest
		.fn<() => Promise<Usuario[]>>()
		.mockResolvedValue([usuarioJuan]),
	toDTO: jest
		.fn<(usuario) => Usuario>()
		.mockImplementation((usuario) => usuario)
};

const notificationController = new NotificacionController(notificacionService, usuarioServiceMock);
*/
server.setController(NotificacionController, notificationController);

registerNotificacionRoutes(server.app, server.getController.bind(server), mockJwtCheck);

describe("GET y PATCH /notificaciones/", () => {
	beforeEach(() => {
		// Manualmente seteo esto porque en los test los modifico
		notificacionDeJuan.leida = false;
		notificacionLeidaDeJuan.leida = true;
	});
	test("Obtener una notificación con una id espefícica", async () => {
		const response = await request(server.app).get(
			"/notificaciones/000000000000000000000001"
		);

		expect(response.status).toBe(200);
		expect(response.body.id).toBe("000000000000000000000001");
	});
	test("La notificacion no está leida", async () => {
		const response = await request(server.app).get(
			"/notificaciones/000000000000000000000001"
		);

		expect(response.status).toBe(200);
		expect(response.body.leida).toBeFalsy();
	});
	test("Leer una notificación", async () => {
		const response = await request(server.app)
			.patch("/notificaciones/000000000000000000000001")
			.send({
				leida: true
			});

		expect(response.status).toBe(200);
		expect(response.body.leida).toBeTruthy();
	});
});

describe("GET /notificaciones/usuarios/yo", () => {
	beforeEach(() => {
		// Manualmente seteo esto porque en los test los modifico
		notificacionDeJuan.leida = false;
		notificacionLeidaDeJuan.leida = true;
	});
	test("Obtener todas las notificaciones de Juan", async () => {
		const response = await request(server.app).get(
			"/notificaciones/usuario/yo"
		);

		expect(response.status).toBe(200);
		expect(response.body).toHaveLength(2);
	});

	test("Obtener notificaciones leidas de Juan", async () => {
		const response = await request(server.app).get(
			"/notificaciones/usuario/yo?leida=true",
		);

		expect(response.status).toBe(200);
		expect(response.body).toHaveLength(1);
		expect(response.body[0].leida).toBeTruthy();
	});

	test("Obtener notificaciones NO leidas de Juan", async () => {
		const response = await request(server.app)
		.get("/notificaciones/usuario/yo?leida=false");

		expect(response.status).toBe(200);
		expect(response.body).toHaveLength(1);
		expect(response.body[0].leida).toBeFalsy();
	});
});
