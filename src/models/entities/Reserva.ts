import { Alojamiento } from "./Alojamiento.js";
import { RangoFechas } from "./RangoFechas.js";
import { Usuario } from "./Usuario.js";

export class Reserva {
	//id: number;
	fechaAlta: Date;
	huespedReservador: Usuario;
	cantHuespedes: number;
	alojamiento: Alojamiento;
	rangoFechas: RangoFechas;
	estado: EstadoReserva;
	precioPorNoche: number;

	constructor(
		fechaAlta = new Date(),
		huespedReservador: Usuario,
		cantHuespedes: number,
		alojamiento: Alojamiento,
		rangoFechas: RangoFechas,
		estado = EstadoReserva.PENDIENTE,
		precioPorNoche: number
	) {
		this.huespedReservador = huespedReservador;
		this.cantHuespedes = cantHuespedes;
		this.alojamiento = alojamiento;
		this.rangoFechas = rangoFechas;
		this.estado = estado;
		this.precioPorNoche = precioPorNoche;
		this.fechaAlta = new Date();
	}


	actualizarEstado(nuevoEstado: EstadoReserva) {
		this.estado = nuevoEstado;
	}

}

export enum EstadoReserva {
	PENDIENTE,
	CONFIRMADA,
	CANCELADA
}
