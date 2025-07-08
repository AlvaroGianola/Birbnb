import { expect, test, describe, beforeEach } from "@jest/globals";
import { FactoryNotificacion } from "../../../../src/models/entities/Notificacion";
import { EstadoReserva, Reserva } from "../../../../src/models/entities/Reserva";
import { TipoUsuario, Usuario } from "../../../../src/models/entities/Usuario";
import { Alojamiento, Moneda } from "../../../../src/models/entities/Alojamiento";
import { Direccion } from "../../../../src/models/entities/Direccion";
import { Ciudad } from "../../../../src/models/entities/Ciudad";
import { Pais } from "../../../../src/models/entities/Pais";
import { RangoFechas } from "../../../../src/models/entities/RangoFechas";

// domain/Notificacion.test.js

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
	140000,
	120000,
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

describe("FactoryNotificacion", () => {

	test("should create a notification for CANCELADA state", () => {
		reserva.estado = EstadoReserva.CANCELADA;
		const notificacion = FactoryNotificacion.crearSegunReserva(
			reserva,
			"Me arrepentí"
		);

		const mensaje = JSON.parse(notificacion.mensaje);
		expect(mensaje.estado).toBe(EstadoReserva.CANCELADA);
		
	});

	test("should create a notification for CONFIRMADA state", () => {
		reserva.estado = EstadoReserva.CONFIRMADA;
		const notificacion = FactoryNotificacion.crearSegunReserva(
			reserva,
			"mock motivo de la reserva"
		);

		const mensaje = JSON.parse(notificacion.mensaje);
		expect(mensaje.estado).toBe(EstadoReserva.CONFIRMADA);
		
	});

	test("should create a notification for PENDIENTE state", () => {
		reserva.estado = EstadoReserva.PENDIENTE;
		const notificacion = FactoryNotificacion.crearSegunReserva(
			reserva,
			"motivo de la reserva"
		);

		const mensaje = JSON.parse(notificacion.mensaje);
		expect(mensaje.estado).toBe(EstadoReserva.PENDIENTE);
		expect(mensaje.diaCheckIn).toBe("2025-10-01T00:00:00.000Z");
		expect(mensaje.diaCheckOut).toBe("2025-10-05T00:00:00.000Z");
	});

	/*test("should throw an error for an unknown state", () => {
		mockReserva.estado = "UNKNOWN_STATE";

		
		expect(()=> FactoryNotificacion.crearSegunReserva(mockReserva,""))
		.toThrow("Caso del factory no contemplado");
	});*/
});
