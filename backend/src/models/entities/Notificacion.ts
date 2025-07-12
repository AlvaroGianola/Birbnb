import { Usuario } from "./Usuario.js";
import { ObjectId } from "mongodb";

import { Reserva, EstadoReserva } from "./Reserva.js";
// import { Date } from "date-fns";

export class Notificacion {
	id: any;
	data: string;
	usuario: Usuario;
	fechaAlta: Date;
	leida: boolean;
	fechaLeida: Date;

	constructor(data: string, usuario: Usuario) {
		this.data = data;
		this.usuario = usuario;
		this.fechaAlta = new Date();
		this.leida = false;
	}
}

export class FactoryNotificacion {

	static crearSegunReserva(reserva: Reserva, motivo: string): Notificacion {
		let data = this.dataGenerica(reserva);

		switch (reserva.estado) {
			case EstadoReserva.CANCELADA:
				data.motivo = motivo;
				data.saludo = `Hola ${data.anfitrion}, la reserva del huésped ${data.huesped} fue cancelada. Motivo: ${motivo}.`;
				return new Notificacion(JSON.stringify(data), reserva.alojamiento.anfitrion);

			case EstadoReserva.CONFIRMADA:
				data.saludo = `Hola ${data.anfitrion}, una solicitud de reserva acaba de ser realizada por "${data.huesped}".`;
				return new Notificacion(JSON.stringify(data), reserva.alojamiento.anfitrion);

			case EstadoReserva.PENDIENTE: {
				data.saludo = `Hola ${data.huesped}, tu reserva del alojamiento "${data.alojamiento}" fue confirmada.`;
				return new Notificacion(JSON.stringify(data), reserva.huespedReservador);
			}

			default:
				throw new Error("Caso del factoryNotificacion no contemplado");
		}
	}

	private static dataGenerica(reserva: Reserva): any {
		// esto se va a leer del consumidor de la api para saber qué notifica sobre la reserva
		let dataGenerica = {
			estado: reserva.estado,
			anfitrion: reserva.alojamiento.anfitrion.nombre,
			huesped: reserva.huespedReservador.nombre,
			alojamiento: reserva.alojamiento.nombre,
			idReserva: reserva.id
		}

		return dataGenerica;
	}

	static crearRecordatorioCheckIn(reserva: Reserva): Notificacion {
		let data = this.dataGenerica(reserva);
		data.diaCheckIn = reserva.rangoFechas.fechaInicio;
		data.horarioCheckIn = reserva.alojamiento.horarioCheckIn;
		data.saludo = `Hola ${data.huesped}, recordatorio: el horario de check-in es ${data.horarioCheckIn}.`;

		return new Notificacion(JSON.stringify(data), reserva.huespedReservador);
	}

	static crearRecordatorioCheckOut(reserva: Reserva): Notificacion {
		let data = this.dataGenerica(reserva);
		data.diaCheckOut = reserva.rangoFechas.fechaFin;
		data.horarioCheckOut = reserva.alojamiento.horarioCheckOut;
		data.saludo = `Hola ${data.huesped}, recordatorio: el horario de check-out es ${data.horarioCheckOut}.`;

		return new Notificacion(JSON.stringify(data), reserva.huespedReservador);
	}
}
