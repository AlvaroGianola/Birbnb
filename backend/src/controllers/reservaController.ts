/**
 * Gestión de Reservas
 * 
 * La plataforma debe permitir a los usuarios realizar reservas sobre los alojamientos disponibles. Esto implica la implementación de endpoints que gestionen el ciclo de vida de una reserva:
 * 
 * Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
 * 
 * Cancelación de una reserva antes de su fecha de inicio.
 * 
 * Consulta del historial de reservas de un usuario.
 * 
 * Modificación de una reserva dentro de las reglas establecidas por el Sistema (por ejemplo, cambios de fechas si el alojamiento sigue disponible).

 */

import { ReservaService } from "../services/reservaService.js";

export class ReservaController {
	reservaService: ReservaService;

	constructor(reservaService) {
		this.reservaService = reservaService;
	}

	async findById(req, res) {
		try {
			const id = req.params.id;
			const reserva = await this.reservaService.findById(id);
			res.status(200).json(reserva);
		} catch (error) {
			//ver mejor el manejo de errores
			res.status(error.status || 500).json({
				error:
					error || "Error interno del servidor al buscar la reserva"
			});
		}
	}

	async crearSegunDisponibilidad(req, res) {
		//se fija si esta disponible en un rango de fechas y si no lo esta, se le avisa al usuario
		try {
			const reserva = req.body;
			const motivo = req.body.motivo;
			const reservaCreada =
				await this.reservaService.crearSegunDisponibilidad(
					reserva,
					motivo
				);
			res.status(201).json(reservaCreada);
		} catch (error) {
			//ver mejor el manejo de errores
			res.status(error.status || 500).json({
				errorMsg: "Error al crear la reserva",
				error: error
			});
		}
	}

	async cancelarReserva(req, res) {
		//teniendo en cuenta que debe ser antes de la fecha de inicio
		try {
			const reserva = req.body.reserva;
			const motivo = req.body.motivo;
			const reservaCancelada = await this.reservaService.cancelarReserva(
				reserva,
				motivo
			);
			res.status(200).json(reservaCancelada);
		} catch (error) {
			//ver mejor el manejo de errores
			res.status(500).json({
				errorMsg: "Error al cancelar la reserva",
				error: error
			});
		}
	}

	async consultarHistorialUsuario(req, res) {
		//se le pasa el id del usuario y se le devuelve el historial de reservas
		try {
			const idUsuario = req.params.idUsuario;
			const reservas =
				await this.reservaService.consultarHistorialUsuario(idUsuario);
			res.status(200).json(reservas);
		} catch (error) {
			//ver mejor el manejo de errores
			res.status(500).json({
				errorMsg: "Error al consultar el historial de reservas",
				error: error
			});
		}
	}
	async modificarReserva(req, res) {
		//se le pasa el id de la reserva y se le devuelve la reserva modificada
		// solo cambia si no esta confirmada \
		try {
			const motivo = req.body.motivo;
			const reserva = req.body.reserva;
			const reservaModificada =
				await this.reservaService.modificarReserva(reserva, motivo);

			res.status(200).json(reservaModificada);
		} catch (error) {
			//ver mejor el manejo de errores
			res.status(500).json({
				errorMsg: "Error al modificar la reserva",
				error: error
			});
		}
	}
}
