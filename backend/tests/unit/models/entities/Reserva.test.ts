import { test, describe, expect } from "@jest/globals";
import {
	Alojamiento,
	Moneda
} from "../../../../src/models/entities/Alojamiento";
import { Ciudad } from "../../../../src/models/entities/Ciudad";
import { Direccion } from "../../../../src/models/entities/Direccion";
import { Pais } from "../../../../src/models/entities/Pais";
import { RangoFechas } from "../../../../src/models/entities/RangoFechas";
import {
	EstadoReserva,
	Reserva
} from "../../../../src/models/entities/Reserva";
import { TipoUsuario, Usuario } from "../../../../src/models/entities/Usuario";

describe("Reserva class", () => {
	const direc1 = new Direccion(
		"Calle Falsa",
		123,
		new Ciudad("Buenos Aires", new Pais("Argentina")),
		-34,
		-58.3816
	);
	const gaspi = new Usuario("Gaspar", "gaspi845", TipoUsuario.ANFITRION);
	const aloj1 = new Alojamiento(
		gaspi,
		"Casa de Gaspi",
		"Casa de Gaspar",
		200,
		Moneda.DOLAR_USA,
		"14:00",
		"12:00",
		direc1,
		4,
		[]
	);

	test("should create a Reserva instance with correct properties", () => {
		const huesped1 = new Usuario(
			"Huesped 1",
			"mailhuesped",
			TipoUsuario.HUESPED
		);

		const rangoFechas1 = new RangoFechas(
			new Date("2025-10-01"),
			new Date("2025-10-05")
		);
		const reserva1 = new Reserva(
			huesped1,
			2,
			aloj1,
			rangoFechas1,
			EstadoReserva.PENDIENTE,
			200
		);
		expect(reserva1.estado).toBe(EstadoReserva.PENDIENTE);
		expect(reserva1.huespedReservador.nombre).toBe("Huesped 1");
	});

	test("should add a Reserva to an Alojamiento", () => {
		const huesped1 = new Usuario(
			"Huesped 1",
			"mailhuesped",
			TipoUsuario.HUESPED
		);

		const rangoFechas1 = new RangoFechas(
			new Date("2025-10-01"),
			new Date("2025-10-05")
		);
		const reserva1 = new Reserva(
			huesped1,
			2,
			aloj1,
			rangoFechas1,
			EstadoReserva.PENDIENTE,
			200
		);
		aloj1.agregarReserva(reserva1);
		expect(aloj1.reservas).toContain(reserva1);
	});
});
