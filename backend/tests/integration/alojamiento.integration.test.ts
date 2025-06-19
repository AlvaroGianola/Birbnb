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

import { ObjectId } from "mongodb";

const server = buildTestServer();

server.configureRoutes();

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
	"14:00",
	"12:00",
	direccion,
	4
);

const alojamientoRepository: jest.Mocked<AlojamientoRepository> = {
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
	model: null // si no se usa, lo dejamos como objeto vacío
};

const alojamientoService = new AlojamientoService(alojamientoRepository);
const alojamientoController = new AlojamientoController(alojamientoService);

server.setController(AlojamientoController, alojamientoController);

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
	});
});
