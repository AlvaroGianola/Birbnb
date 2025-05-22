import { Alojamiento } from "./Alojamiento.js";
import { RangoFechas } from "./RangoFechas.js";
import { Usuario } from "./Usuario.js";

export class Reserva {
	#id: number;
	#fechaAlta: Date;
	#huespedReservador: Usuario;
	#cantHuespedes: number;
	#alojamiento: Alojamiento;
	#rangoFechas: RangoFechas;
	#estado: EstadoReserva;
	#precioPorNoche: number;

	constructor(
		huespedReservador: Usuario,
		cantHuespedes: number,
		alojamiento: Alojamiento,
		rangoFechas: RangoFechas,
		estado: EstadoReserva,
		precioPorNoche: number
	) {
		this.#huespedReservador = huespedReservador;
		this.#cantHuespedes = cantHuespedes;
		this.#alojamiento = alojamiento;
		this.#rangoFechas = rangoFechas;
		this.#estado = estado;
		this.#precioPorNoche = precioPorNoche;
		this.#fechaAlta = new Date();
		this.#id = this.asignarId();
	}

	asignarId() {
		return this.alojamiento.buscarUltimaReserva().id; // manera algo ineficiente creo, pero resuelve por ahora.
	}

	actualizarEstado(nuevoEstado: EstadoReserva) {
		this.#estado = nuevoEstado;
	}

	get id() {
		return this.#id;
	}
	get estado() {
		return this.#estado;
	}
	get alojamiento() {
		return this.#alojamiento;
	}
	get rangoFechas() {
		return this.#rangoFechas;
	}
	get huespedReservador() {
		return this.#huespedReservador;
	}
	get fechaAlta() {
		return this.#fechaAlta;
	}

	toDTO() {
		return {
			fechaAlta: this.#fechaAlta,
			huespedReservador: this.#huespedReservador?.nombre,
			cantHuespedes: this.#cantHuespedes,
			alojamiento: this.#alojamiento,
			rangoFechas: this.#rangoFechas.toDTO(),
			estado: this.#estado,
			precioPorNoche: this.#precioPorNoche
		};
	}
}

export enum EstadoReserva {
	PENDIENTE,
	CONFIRMADA,
	CANCELADA,
	ANFITRION
}
