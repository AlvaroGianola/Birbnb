import { Alojamiento } from "./Alojamiento.js";
import { RangoFechas } from "./RangoFechas.js";
import { Usuario } from "./Usuario.js";

export class Reserva {
	fechaAlta;
	huespedReservador;
	cantHuespedes;
	alojamiento;
	rangoFechas: RangoFechas;
	estado;
	precioPorNoche;

	constructor(
		fechaAlta = new Date(),
		huespedReservador: Usuario,
		cantHuespedes: number,
		alojamiento: Alojamiento,
		rangoFechas: RangoFechas,
		estado = EstadoReserva.PENDIENTE,
		precioPorNoche: number
	) {
		
	}

	actualizarEstado(nuevoEstado: EstadoReserva) {
		this.estado = nuevoEstado;
	}

	

}

export enum EstadoReserva {
	PENDIENTE,
	CONFIRMADA,
	CANCELADA,
}
