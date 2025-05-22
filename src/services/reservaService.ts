import { ReservaRepository } from "models/repositories/reservaRepository.js";
import { Service } from "./service.js";
import { AlojamientoService } from "./alojamientoService.js";
import { NotificacionService } from "./notificacionService.js";

import {Reserva} from "../models/entities/Reserva.js";
import { NotFoundError, ErrorReservaYaConfirmada } from "errors/AppError.js";



export class ReservaService implements Service {
	associatedRepository: ReservaRepository;
	ReservaRepository: ReservaRepository; 
	AlojamientoService: AlojamientoService;
	NotificacionService: NotificacionService;
	
	constructor(associatedRepository: ReservaRepository) {
		this.associatedRepository = associatedRepository;
	}

	async findById(id) {
		const reserva = this.ReservaRepository.findById(id);
		return reserva;
	}

	async crearSegunDisponibilidad(reserva, motivo) {
		//se fija si esta disponible en un rango de fechas y si no lo esta, se le avisa al usuario

			const disponibilidad = await AlojamientoService.buscarDisponibilidad(reserva.alojamiento, reserva.fechaInicio, reserva.fechaFin);
			const nuevaReserva = await this.ReservaRepository.crear(reserva);
			const alojamiento = await this.ReservaRepository.agregarReservas(reserva);
			const notificacion = await NotificacionService.crear(reserva, motivo);
			return nuevaReserva.toDTO();
			
		
	}
	async cancelarReserva(reserva, motivo) {
		//teniendo en cuenta que debe ser antes de la fecha de inicio
		if (reserva.fechaInicio > new Date()) {
			const reservaExistente = await this.ReservaRepository.findById(reserva._id);
			if (!reservaExistente) {
				throw new NotFoundError();
			}
			const reservaCancelada = await this.ReservaRepository.borrar(reserva);
			const alojamiento = await this.AlojamientoService.borrarReservas(reservaCancelada);
			const notificacion = await this.NotificacionService.crear(reservaCancelada, motivo);
			return reservaCancelada.toDTO();
		}
		else {
			throw new ErrorReservaYaConfirmada();

		}
	}
	async consultarHistorialUsuario(idUsuario) {
		//se le pasa el id del usuario y se le devuelve el historial de reservas
		try {
		const reservas:Reserva[] = await this.ReservaRepository.findByUsuario(idUsuario);
		return reservas.map((reserva) => this.toDTO(reserva));
		}
		catch (error) {
			throw new NotFoundError();
		}
		
	}

	async modificarReserva(reserva, motivo) {
		//se le pasa el id de la reserva y se le devuelve la reserva modificada
		// por ahora solo cambiar si no esta confirmada
		const reservaVieja = await this.ReservaRepository.findById(reserva._id);
		if (!reservaVieja) {
			throw new NotFoundError();
		}
		if (reserva.estado === 'PENDIENTE') {
			const reservaModificada = await this.ReservaRepository.update(reserva);
			const notificacion = await this.NotificacionService.crear(reservaModificada, motivo);
			return reservaModificada.toDTO();
		}
		else {
			throw new ErrorReservaYaConfirmada();
		}
		// de alguna forma tenes que cancelar la reserva ver si esta disponible y si no lo esta volver a crear exactamente igual que antes 

	}

	
		toDTO(reserva: Reserva) {
			return {
				fechaAlta: reserva.fechaAlta,
				huespedReservador: reserva.huespedReservador?.nombre,
				cantHuespedes: reserva.cantHuespedes,
				alojamiento: reserva.alojamiento?.nombre,
				rangoFechas: {
					fechaInicio: reserva.rangoFechas?.fechaInicio,
					fechaFin: reserva.rangoFechas?.fechaFin
				},
				estado: reserva.estado,
				precioPorNoche: reserva.precioPorNoche
			};
		}
}

