import { NotificacionRepository } from "../models/repositories/notificacionRepository.js";
import { Service } from "./service";
import { FactoryNotificacion, Notificacion } from "../models/entities/Notificacion.js";
import { NotificacionOutputDTO } from "../models/dtos/NotificacionOutputDTO.js";
import { Reserva } from "models/entities/Reserva.js";

// TODO manejo de errores
export class NotificacionService {
	notificationRepository: NotificacionRepository;

	constructor(notificationRepository: NotificacionRepository) {
		this.notificationRepository = notificationRepository;
	}

	async findAll(): Promise<NotificacionOutputDTO[]> {
		const notificaciones: Notificacion[] = await this.notificationRepository.findAll();

		return notificaciones.map(n => this.toDTO(n));
	}

	async findById(id: any): Promise<NotificacionOutputDTO> {
		const notificacion: Notificacion = await this.notificationRepository.findById(id);
		
		return this.toDTO(notificacion);
	}

	async crear(reserva: Reserva, motivo: string): Promise<NotificacionOutputDTO> {
		const notificacion = FactoryNotificacion.crearSegunReserva(reserva, motivo);	
		const nuevaNotificacion: Notificacion = await this.notificationRepository.save(notificacion);
		
		return this.toDTO(nuevaNotificacion);
	}

	toDTO(notificacion: Notificacion) {

		return new NotificacionOutputDTO(
			notificacion.id,
			notificacion.mensaje, 
			notificacion.usuario.id, 
			notificacion.fechaAlta,
			notificacion.leida,
			notificacion.fechaLeida
		);
	}
}
