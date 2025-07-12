import { EstadoReserva, Reserva } from "./Reserva.js";
import { Usuario } from "./Usuario.js";

import { FactoryNotificacion, Notificacion } from "./Notificacion.js";

export class CambioEstadoReserva {
	id: any;
	fecha;
	estado;
	reserva;
	motivo;
	usuario;

	constructor(
		fecha: Date,
		estado: EstadoReserva,
		reserva: Reserva,
		motivo: string,
		usuario: Usuario
	) {
		this.fecha = fecha;
		this.estado = estado;
		this.reserva = reserva;
		this.motivo = motivo;
		this.usuario = usuario;
	}
}
