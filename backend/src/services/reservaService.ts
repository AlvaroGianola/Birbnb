import { ReservaRepository } from "../models/repositories/reservaRepository.js";
import { AlojamientoService } from "./alojamientoService.js";
import { NotificacionService } from "./notificacionService.js";
import { EstadoReserva, Reserva } from "../models/entities/Reserva.js";
import { ReservaYaConfirmadaError } from "../errors/ReservaYaConfirmadaError.js";
import { ReservaNoEncontradaError } from "../errors/ReservaNoEncontradaError.js";
import { UsuarioService } from "./usuarioService.js";
import { RangoFechas } from "../models/entities/RangoFechas.js";
import { AppError } from "../errors/AppError.js";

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
		this.usuarioService = usuarioService;
	}

	async findById(id) {
		const reserva = await this.reservaRepository.findById(id);
		return reserva;
	}

	async crearSegunDisponibilidad(reservaDTO: any, huespedAuth: any) {
		const huesped =
			await this.usuarioService.findOrCreateByKeycloakAuth(huespedAuth);
		const alojamiento = await this.alojamientoService.findById(
			reservaDTO.idAlojamiento
		);

		const fechaInicio = new Date(reservaDTO.rangoFechas.fechaInicio);
		const fechaFin = new Date(reservaDTO.rangoFechas.fechaFin);

		const reserva = new Reserva(
			huesped,
			reservaDTO.cantHuespedes,
			alojamiento,
			new RangoFechas(fechaInicio, fechaFin)
		);

		//se fija si esta disponible en un rango de fechas y si no lo esta, se le avisa al usuario
		const disponible = await this.alojamientoService.buscarDisponibilidad(
			alojamiento.id,
			reserva.rangoFechas
		);
		if (!disponible) {
			throw new AppError(
				"El alojamiento no está disponible en las fechas seleccionadas.",
				409
			);
		}
		const nuevaReserva = await this.reservaRepository.save(reserva);

		await this.alojamientoService.agregarReservas(nuevaReserva);
		//console.log("Reserva guardada:", nuevaReserva);
		try {
			await this.notificacionService.crear(
				nuevaReserva,
				reservaDTO.motivo
			);
		} catch (error) {
			//console.error("Error al crear la notificación:", error);
		}
		//console.log("Reserva creada");
		return this.toDTO(nuevaReserva);
	}

	async cancelarReserva(idReserva, motivo) {
		const reserva = await this.reservaRepository.findById(idReserva);
		if (!reserva) {
			throw new ReservaNoEncontradaError();
		}
		//teniendo en cuenta que debe ser antes de la fecha de inicio
		if (reserva.rangoFechas.fechaInicio <= new Date()) {
			throw new ReservaYaConfirmadaError();
		}
		reserva.estado = EstadoReserva.CANCELADA;
		const reservaCancelada = await this.reservaRepository.save(reserva);
		await this.alojamientoService.borrarReservas(reservaCancelada);
		await this.notificacionService.crear(reservaCancelada, motivo);

		return this.toDTO(reservaCancelada);
	}

	async consultarHistorialUsuario(huespedAuth: any) {
		const usuario =
			await this.usuarioService.findOrCreateByKeycloakAuth(huespedAuth);

		const reservas: Reserva[] = await this.reservaRepository.findByUsuario(
			usuario.id
		);
		return reservas.map((reserva) => this.toDTO(reserva));
	}

	async modificarReserva(reservaDTO: any) {
		//se le pasa el id de la reserva y se le devuelve la reserva modificada
		// por ahora solo cambiar si no esta confirmada
		const reservaVieja = await this.reservaRepository.findById(
			reservaDTO.idReserva
		);
		if (!reservaVieja) {
			throw new ReservaNoEncontradaError();
		}

		if (reservaVieja.estado !== EstadoReserva.PENDIENTE) {
			throw new ReservaYaConfirmadaError();
		}

		if (reservaDTO.cantHuespedes) {
			if (
				!reservaVieja.alojamiento.puedenAlojarse(
					reservaDTO.cantHuespedes
				)
			) {
				throw new AppError(
					"El alojamiento no puede alojar la cantidad de huéspedes especificada.",
					409
				);
			}
		}

		if (reservaDTO.rangoFechas) {
			const fechaInicio = new Date(reservaDTO.rangoFechas.fechaInicio);
			const fechaFin = new Date(reservaDTO.rangoFechas.fechaFin);
			const rangoFechas = new RangoFechas(fechaInicio, fechaFin);

			if (!reservaVieja.alojamiento.estasDisponibleEn(rangoFechas)) {
				throw new AppError(
					"El alojamiento no está disponible en las fechas seleccionadas.",
					409
				);
			}

			reservaVieja.rangoFechas.fechaInicio = fechaInicio;
			reservaVieja.rangoFechas.fechaFin = fechaFin;
		}

		if (reservaDTO.estado) {
			reservaVieja.estado = reservaDTO.estado;
		}

		if (reservaDTO.cantHuespedes) {
			reservaVieja.cantHuespedes = reservaDTO.cantHuespedes;
		}

		const reservaModificada =
			await this.reservaRepository.save(reservaVieja);
		await this.notificacionService.crear(
			reservaModificada,
			reservaDTO.motivo
		);

		return this.toDTO(reservaModificada);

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
