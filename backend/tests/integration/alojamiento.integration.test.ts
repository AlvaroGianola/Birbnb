import request from "supertest";
import { buildTestServer } from "./utils/server";
import { describe, expect, jest, test, beforeEach } from "@jest/globals";
import { Alojamiento, Moneda } from "../../src/models/entities/Alojamiento";
import { AlojamientoController } from "../../src/controllers/alojamientoController";
import { AlojamientoService } from "../../src/services/alojamientoService";
import { AlojamientoRepository } from "../../src/models/repositories/alojamientoRepository";
import { Usuario, TipoUsuario } from "../../src/models/entities/Usuario";
import { Pais } from "../../src/models/entities/Pais";
import { Ciudad } from "../../src/models/entities/Ciudad";
import { Direccion } from "../../src/models/entities/Direccion";
import { Reserva, EstadoReserva } from "../../src/models/entities/Reserva";
import { RangoFechas } from "../../src/models/entities/RangoFechas";

import { ObjectId } from "mongodb";
import { register } from "module";
import { registerAlojamientoRoutes } from "../../src/routes/alojamientoRoutes";

const server = buildTestServer();


const pais = new Pais("Argentina");
const ciudad = new Ciudad("Buenos Aires", pais);
const direccion = new Direccion("Calle Falsa", 123, ciudad, -34, -58.3816);
const anfitrion = new Usuario("Gaspar", "gaspi845", TipoUsuario.ANFITRION);
const alojamiento = new Alojamiento(
	anfitrion,
	"Casa de Gaspi",
	"Casa de Gaspar",
	200,
	Moneda.DOLAR_USA,
	140000,
	120000,
	direccion,
	4,
);

const alojamientoRepository: jest.Mocked<AlojamientoRepository> = {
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
		.fn<(alojamiento: Alojamiento) => Promise<Alojamiento>>()
		.mockImplementation((alojamiento) => {
			return Promise.resolve(alojamiento);
		}),
	deleteById: jest
		.fn<(id) => Promise<boolean>>()
		.mockResolvedValue(true),
	// si no se usa, lo dejamos como objeto vacío
	model: null
};

const alojamientoService = new AlojamientoService(alojamientoRepository);
const alojamientoController = new AlojamientoController(alojamientoService);

server.setController(AlojamientoController, alojamientoController);
//server.configureRoutes();
registerAlojamientoRoutes(server.app, server.getController.bind(server));


describe("AlojamientoController", () => {
	beforeEach(() => {});

	test("GET /alojamientos should return all alojamientos", async () => {
		const response = await request(server.app)
			.get("/alojamientos")
			.query({ page: 1, limit: 10 })
			.send({ filter: {} });

		expect(response.status).toBe(200);
		expect(response.body.data[0]).toMatchObject({
			nombre: "Casa de Gaspi",
			anfitrion: "Gaspar", // ya no es un Usuario
			direccion: {
				calle: "Calle Falsa",
				ciudad: {
					nombre: "Buenos Aires",
					pais: {
						nombre: "Argentina"
					}
				}
			}
		});

		expect(alojamientoRepository.findAll).toHaveBeenCalledWith({});
	});
	test("GET /alojamientos/:id should return an alojamiento by ID", async () => {
		const response = await request(server.app).get(
			`/alojamientos/${alojamiento.id}`
		);

		expect(response.status).toBe(200);
		expect(response.body).toMatchObject({
			nombre: "Casa de Gaspi",
			anfitrion: "Gaspar", // ya no es un Usuario
			direccion: {
				calle: "Calle Falsa",
				ciudad: {
					nombre: "Buenos Aires",
					pais: {
						nombre: "Argentina"
					}
				}
			}
		});

		expect(alojamientoRepository.findById).toHaveBeenCalled();
	});

	//el put que agrega una reserva a la lista de reservas del alojamiento
	test("POST /alojamientos/reservas/:id should add a reservation to an alojamiento", async () => {
		
		const reserva = new Reserva(
			new Usuario("Juan", "juan@gmail.com", TipoUsuario.HUESPED),
			2,
			alojamiento,
			new RangoFechas(new Date("2025-10-01"), new Date("2025-10-05")),
			EstadoReserva.PENDIENTE,
			200,
		);
		
		const response = await request(server.app)
			.post(`/alojamientos/${alojamiento.id}/reservas`)
			.send(reserva);
		expect(response.status).toBe(200);
		expect(alojamientoRepository.save).toHaveBeenCalled();
	});

	// tambien deberia poder borrar una reserva de un alojamiento
	test("DELETE /alojamientos/reservas/:id should remove a reservation from an alojamiento", async () => {
		const reservaId = new ObjectId().toString(); // Simulamos un ID de reserva
		const response = await request(server.app)
			.delete(`/alojamientos/${alojamiento.id}/reservas//${reservaId}`);

		expect(response.status).toBe(200);
		expect(alojamientoRepository.save).toHaveBeenCalledWith(alojamiento);
	});
	/*
	test("POST /alojamientos should create a new alojamiento", async () => {
		const response = await request(server.app)
			.post("/alojamientos")
			.send(alojamiento);

		expect(response.status).toBe(201);
		expect(response.body).toEqual(alojamiento);
		expect(alojamientoRepository.save).toHaveBeenCalledWith(alojamiento);
	});

	test("DELETE /alojamientos/:id should delete an alojamiento", async () => {
		const response = await request(server.app).delete(
			`/alojamientos/${alojamiento.id}`
		);

		expect(response.status).toBe(200);
		expect(response.body).toEqual({ success: true });
		expect(alojamientoRepository.deleteById).toHaveBeenCalledWith(
			alojamiento.id
		);
	});*/
});
