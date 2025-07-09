import { NotificacionRepository } from "../models/repositories/notificacionRepository.js";

import {
	FactoryNotificacion,
	Notificacion
} from "../models/entities/Notificacion.js";
import { EstadoReserva, Reserva } from "../models/entities/Reserva.js";
import { NotificacionNoEncontradaError } from "../errors/NotificacionNoEncontradaError.js";

// TODO manejo de errores
export class NotificacionService {
	notificationRepository: NotificacionRepository;

	constructor(notificationRepository: NotificacionRepository) {
		this.notificationRepository = notificationRepository;
	}

	async findAll(filters = {}): Promise<any[]> {
		const notificaciones: Notificacion[] =
			await this.notificationRepository.findAll(filters);
			
		return notificaciones.map((n) => this.toDTO(n));
	}

	async findById(id: any): Promise<any> {
		const notificacion: Notificacion =
			await this.notificationRepository.findById(id);

		if (!notificacion) {
			throw new NotificacionNoEncontradaError(id);
		}

		return this.toDTO(notificacion);
	}

	async leerNotificacion(id: any): Promise<any> {
		const notificacion: Notificacion =
			await this.notificationRepository.findById(id);

		if (!notificacion) {
			throw new NotificacionNoEncontradaError(id);
		}

		if (!notificacion.leida) {
			notificacion.fechaLeida = new Date();
		}

		notificacion.leida = true;

		const notificacionGuardada: Notificacion =
			await this.notificationRepository.save(notificacion);

		return this.toDTO(notificacionGuardada);
	}

	async crear(
		reserva: Reserva,
		motivo: string
	): Promise<any> {
		const notificacion = FactoryNotificacion.crearSegunReserva(
			reserva,
			motivo
		);
		if (reserva.estado === EstadoReserva.CONFIRMADA) {
			// Se crean los recordatorios
			const notificacionCheckIn: Notificacion =
				FactoryNotificacion.crearRecordatorioCheckIn(reserva);
			console.log("Notificación de Check-in creada:", notificacionCheckIn);
			const notificacionCheckOut: Notificacion =
				FactoryNotificacion.crearRecordatorioCheckOut(reserva);
			console.log("Notificación de Check-out creada:", notificacionCheckOut);

			const guardadaCheckin = await this.notificationRepository.save(notificacionCheckIn);
			console.log("Notificación de Check-in guardada:", guardadaCheckin);
			await this.notificationRepository.save(notificacionCheckOut);
			console.log("Notificación de Check-out guardada:", notificacionCheckOut);
		}

		const nuevaNotificacion: Notificacion =
			await this.notificationRepository.save(notificacion);
		console.log("Notificación guardada:", nuevaNotificacion);
		return this.toDTO(nuevaNotificacion);
	}

	toDTO(notificacion: Notificacion) {
		return {
			id: notificacion.id,
			usuarioId: notificacion.usuario.id,
			mensaje: notificacion.mensaje,
			fechaAlta: notificacion.fechaAlta,
			leida: notificacion.leida,
			fechaLeida: notificacion.fechaLeida
		}
	}
}
