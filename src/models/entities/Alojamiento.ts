import { Direccion } from "./Direccion.js";
import { Foto } from "./Foto.js";
import { RangoFechas } from "./RangoFechas.js";
import { EstadoReserva, Reserva } from "./Reserva.js";
import { Usuario } from "./Usuario.js";
import { ObjectId } from "mongodb";

export class Alojamiento {
	id: ObjectId;
	anfitrion: Usuario;
	nombre: string;
	descripcion: string;
	precioPorNoche: number;
	moneda: Moneda;
	horarioCheckIn: string;
	horarioCheckOut: string;
	direccion: Direccion;
	cantHuespedesMax: number;
	caracteristicas: Caracteristica[] = [];
	reservas: Reserva[] = [];
	fotos: Foto[] = [];

	// constructor de la clase
	constructor(
		anfitrion: Usuario,
		nombre: string,
		descripcion: string,
		precioPorNoche: number,
		moneda: Moneda,
		horarioCheckIn: string,
		horarioCheckOut: string,
		direccion: Direccion,
		cantHuespedesMax: number,
		id?: ObjectId
	) {
		this.id = this.nuevoId(id);
		this.anfitrion = anfitrion;
		this.nombre = nombre;
		this.descripcion = descripcion;
		this.precioPorNoche = precioPorNoche;
		this.moneda = moneda;
		this.horarioCheckIn = horarioCheckIn;
		this.horarioCheckOut = horarioCheckOut;
		this.direccion = direccion;
		this.cantHuespedesMax = cantHuespedesMax;
	}

	estasDisponibleEn(rangoDeFechas: RangoFechas): boolean {
		return !this.reservasConfirmadas().some((reserva) =>
			reserva.rangoFechas.seSuperponeCon(rangoDeFechas)
		);
	}

	// Para toda reserva pert. reservasConf: E reserva => reserva.rangoFechas (se superpone con) rangoFechas
	// .... : V reserva => ! ....

	reservasConfirmadas() {
		return this.reservas.filter(
			(reserva) => reserva.estado == EstadoReserva.CONFIRMADA
		);
	}

	tuPrecioEstaDentroDe(valorMinimo: number, valorMaximo: number) {
		return (
			this.precioPorNoche <= valorMaximo &&
			this.precioPorNoche >= valorMinimo
		);
	}
	tenesCaracteristica(caracteristica: Caracteristica) {
		return this.caracteristicas.includes(caracteristica);
	}
	puedenAlojarse(cantHuespedes: number) {
		return cantHuespedes <= this.cantHuespedesMax;
	}

	agregarReserva(reserva: Reserva): void {
		this.reservas.push(reserva);
	}

	agregarCaracteristica(caracteristica: Caracteristica) {
		this.caracteristicas.push(caracteristica);
	}

	buscarReservaPorId(idReserva): Reserva {
		return this.reservas.find((reserva) => reserva.id == idReserva);
	}

	borrarReserva(idReserva): void {
		const index = this.reservas.findIndex(
			(reserva) => reserva.id == idReserva
		);
		this.reservas.splice(index, 1);
	}

	buscarUltimaReserva(): Reserva {
		return this.reservas.at(-1);
	}

	nuevoId(id?: ObjectId): ObjectId {
		if (id) {
			return id;
		} else {
			return new ObjectId();
		}
	}
}

export enum Caracteristica {
	WIFI,
	PISCINA,
	MASCOTAS_PERMITIDAS,
	ESTACIONAMIENTO
}

export enum Moneda {
	DOLAR_USA,
	PESO_ARG,
	REALES
}
