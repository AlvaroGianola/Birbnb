import { NotificacionRepository } from "../models/repositories/notificacionRepository.js";

import {
	FactoryNotificacion,
	Notificacion
} from "../models/entities/Notificacion.js";
import { NotificacionOutputDTO } from "../models/dtos/NotificacionOutputDTO.js";
import { EstadoReserva, Reserva } from "../models/entities/Reserva.js";
import { NotFoundError } from "../errors/AppError.js";

// TODO manejo de errores
export class NotificacionService {
	notificationRepository: NotificacionRepository;

	constructor(notificationRepository: NotificacionRepository) {
		this.notificationRepository = notificationRepository;
	}

	async findAll(filters = {}): Promise<NotificacionOutputDTO[]> {
		const notificaciones: Notificacion[] =
			await this.notificationRepository.findAll(filters);

		return notificaciones.map((n) => this.toDTO(n));
	}

	async findById(id: any): Promise<NotificacionOutputDTO> {
		const notificacion: Notificacion =
			await this.notificationRepository.findById(id);

		if (!notificacion) {
			throw new NotFoundError(`Notificación con id ${id} no encontrado`);
		}

		return this.toDTO(notificacion);
	}

	async leerNotificacion(id: any): Promise<NotificacionOutputDTO> {
		const notificacion: Notificacion =
			await this.notificationRepository.findById(id);

		if (!notificacion) {
			throw new NotFoundError(`Notificación con id ${id} no encontrado`);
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
	): Promise<NotificacionOutputDTO> {
		const notificacion = FactoryNotificacion.crearSegunReserva(
			reserva,
			motivo
		);

		if (reserva.estado == EstadoReserva.CONFIRMADA) {
			// Se crean los recordatorios
			const notificacionCheckIn: Notificacion =
				FactoryNotificacion.crearRecordatorioCheckIn(reserva);
			const notificacionCheckOut: Notificacion =
				FactoryNotificacion.crearRecordatorioCheckOut(reserva);

			await this.notificationRepository.save(notificacionCheckIn);
			await this.notificationRepository.save(notificacionCheckOut);
		}

		const nuevaNotificacion: Notificacion =
			await this.notificationRepository.save(notificacion);

		return this.toDTO(nuevaNotificacion);
	}

	toDTO(notificacion: Notificacion) {
		return new NotificacionOutputDTO(
			notificacion.id,
			notificacion.usuario.id,
			notificacion.mensaje,
			notificacion.fechaAlta,
			notificacion.leida,
			notificacion.fechaLeida
		);
	}
}
