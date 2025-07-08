import { ReservaRepository } from "../models/repositories/reservaRepository.js";

import { AlojamientoService } from "./alojamientoService.js";
import { NotificacionService } from "./notificacionService.js";

import { EstadoReserva, Reserva } from "../models/entities/Reserva.js";
import { ReservaYaConfirmadaError } from "../errors/ReservaYaConfirmadaError.js";
import { ReservaNoEncontradaError } from "../errors/ReservaNoEncontradaError.js";
import { UsuarioService } from "./usuarioService.js";
import { RangoFechas } from "../models/entities/RangoFechas.js";
import { NotFoundError } from "../errors/PrimitiveErrors.js";

export class ReservaService {
	reservaRepository: ReservaRepository;
	alojamientoService: AlojamientoService;
	notificacionService: NotificacionService;
	usuarioService: UsuarioService;

	constructor(
		reservaRepository: ReservaRepository,
		alojamientoService: AlojamientoService,
		notificacionService: NotificacionService,
		usuarioService: UsuarioService
	) {
		this.reservaRepository = reservaRepository;
		this.alojamientoService = alojamientoService;
		this.notificacionService = notificacionService;
		this.usuarioService = usuarioService
	}

	async findById(id) {
		const reserva = await this.reservaRepository.findById(id);
		return reserva;
	}

	async crearSegunDisponibilidad(reservaDTO: any) {
		const huesped = await this.usuarioService.findById(reservaDTO.idHuesped)
		const alojamiento = await this.alojamientoService.findById(reservaDTO.idAlojamiento)

		const fechaInicio = new Date(reservaDTO.rangoFechas.fechaInicio)
		const fechaFin = new Date(reservaDTO.rangoFechas.fechaFin)

		const reserva = new Reserva(
			huesped,
			reservaDTO.cantHuespedes,
			alojamiento,
			new RangoFechas(fechaInicio, fechaFin),
			EstadoReserva.PENDIENTE
		)
		const nuevaReserva = await this.reservaRepository.create(reserva);

		//se fija si esta disponible en un rango de fechas y si no lo esta, se le avisa al usuario
		await this.alojamientoService.buscarDisponibilidad(
			alojamiento.id,
			nuevaReserva.rangoFechas
		);
		
		await this.alojamientoService.agregarReservas(nuevaReserva);
		await this.notificacionService.crear(nuevaReserva, reservaDTO.motivo);

		return this.toDTO(nuevaReserva);
	}

	async cancelarReserva(reserva, motivo) {
		//teniendo en cuenta que debe ser antes de la fecha de inicio
		if (reserva.fechaInicio > new Date()) {
			const reservaExistente = await this.reservaRepository.findById(
				reserva.id
			);
			if (!reservaExistente) {
				throw new ReservaNoEncontradaError();
			}
			const reservaCancelada =
				await this.reservaRepository.delete(reserva);
			await this.alojamientoService.borrarReservas(reservaCancelada);
			await this.notificacionService.crear(reservaCancelada, motivo);
			return reservaCancelada.toDTO();
		} else {
			throw new ReservaYaConfirmadaError();
		}
	}

	async consultarHistorialUsuario(idUsuario) {
		//se le pasa el id del usuario y se le devuelve el historial de reservas

		const reservas: Reserva[] =
			await this.reservaRepository.findByUsuario(idUsuario);
		return reservas.map((reserva) => this.toDTO(reserva));
	}

	async modificarReserva(reserva, motivo) {
		//se le pasa el id de la reserva y se le devuelve la reserva modificada
		// por ahora solo cambiar si no esta confirmada
		const reservaVieja = await this.reservaRepository.findById(reserva.id);
		if (!reservaVieja) {
			throw new ReservaNoEncontradaError();
		}
		if (reserva.estado === "PENDIENTE") {
			const reservaModificada =
				await this.reservaRepository.update(reserva);
			await this.notificacionService.crear(reservaModificada, motivo);
			return this.toDTO(reservaModificada);
		} else {
			throw new ReservaYaConfirmadaError();
		}
		// de alguna forma tenes que cancelar la reserva ver si esta disponible y si no lo esta volver a crear exactamente igual que antes
	}

	toDTO(reserva: Reserva) {
		return {
			id: reserva.id,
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
