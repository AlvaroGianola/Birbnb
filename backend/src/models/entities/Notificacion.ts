import { Usuario } from "./Usuario.js";
import { ObjectId } from "mongodb";

import { Reserva, EstadoReserva } from "./Reserva.js";
// import { Date } from "date-fns";

export class Notificacion {
	id: any;
	mensaje: string;
	usuario: Usuario;
	fechaAlta: Date;
	leida: boolean;
	fechaLeida?: Date;

	constructor(
		mensaje: string,
		usuario: Usuario,
		fechaAlta: Date,
		leida: boolean,
		fechaLeida?: Date,
		id?: ObjectId
	) {
		this.mensaje = mensaje;
		this.usuario = usuario;
		this.fechaAlta = fechaAlta;
		this.leida = leida;
		this.fechaLeida = fechaLeida;
	}
}

export class FactoryNotificacion {
	static _crearNotificacion(
		mensaje: string,
		receptorDeLaNotificacion: Usuario
	) {
		return new Notificacion(
			mensaje,
			receptorDeLaNotificacion,
			new Date(),
			false
		);
	}

	static crearRecordatorioCheckIn(reserva: Reserva): Notificacion {
		const anfitrion = reserva.alojamiento.anfitrion;
		const huesped = reserva.huespedReservador;
		const diaCheckIn: Date = reserva.rangoFechas.fechaInicio;
		const horarioCheckIn: String = reserva.alojamiento.horarioCheckIn;
		const mensaje = JSON.stringify({
			anfitrion: anfitrion.nombre,
			huesped: huesped.nombre,
			alojamiento: reserva.alojamiento.nombre,
			diaCheckIn: diaCheckIn,
			saludo: `Hola ${huesped.nombre}, recordatorio: el horario de check-in es "${horarioCheckIn}".`
		});

		return this._crearNotificacion(mensaje, huesped);
	}

	static crearRecordatorioCheckOut(reserva: Reserva): Notificacion {
		const anfitrion = reserva.alojamiento.anfitrion;
		const huesped = reserva.huespedReservador;

		const diaCheckOut: Date = reserva.rangoFechas.fechaFin;
		const horarioCheckOut: String = reserva.alojamiento.horarioCheckOut;
		const mensaje = JSON.stringify({
			anfitrion: anfitrion.nombre,
			huesped: huesped.nombre,
			alojamiento: reserva.alojamiento.nombre,
			diaCheckOut: diaCheckOut,
			saludo: `Hola ${huesped.nombre}, recordatorio: el horario de check-out es "${horarioCheckOut}".`
		});
		return this._crearNotificacion(mensaje, huesped);
	}

	static crearSegunReserva(reserva: Reserva, motivo: string): Notificacion {
		let mensaje: string;
		const anfitrion = reserva.alojamiento.anfitrion;
		const huesped = reserva.huespedReservador;

		switch (reserva.estado) {
			case EstadoReserva.CANCELADA:
				mensaje = JSON.stringify({
					estado: reserva.estado, // esto se va a leer del consumidor de la api para saber qué notifica sobre la reserva
					anfitrion: anfitrion.nombre,
					huesped: huesped.nombre,
					alojamiento: reserva.alojamiento.nombre,
					motivo: motivo,
					saludo: `Hola ${anfitrion.nombre}, la reserva del huesped "${huesped.nombre}" fue cancelada.`
				});
				return FactoryNotificacion._crearNotificacion(
					mensaje,
					anfitrion
				);

			case EstadoReserva.CONFIRMADA:
				mensaje = JSON.stringify({
					estado: reserva.estado,
					anfitrion: anfitrion.nombre,
					huesped: huesped.nombre,
					alojamiento: reserva.alojamiento.nombre,
					motivo: motivo,
					saludo: `Hola ${huesped.nombre}, tu reserva fue confirmada por el anfitrión "${anfitrion.nombre}" !`
				});
				return FactoryNotificacion._crearNotificacion(mensaje, huesped);

			case EstadoReserva.PENDIENTE: {
				const diaCheckIn: Date = reserva.rangoFechas.fechaInicio;
				const diaCheckOut: Date = reserva.rangoFechas.fechaFin;
				mensaje = JSON.stringify({
					estado: reserva.estado,
					anfitrion: anfitrion.nombre,
					huesped: huesped.nombre,
					alojamiento: reserva.alojamiento.nombre,
					diaCheckIn: diaCheckIn,
					diaCheckOut: diaCheckOut,
					motivo: motivo,
					saludo: `Hola ${anfitrion.nombre}, una solicitud de reserva acaba de ser realizada por "${huesped.nombre}".`
				});
				return FactoryNotificacion._crearNotificacion(
					mensaje,
					anfitrion
				);
			}

			default:
				throw new Error("Caso del factory no contemplado");
		}
	}
}
