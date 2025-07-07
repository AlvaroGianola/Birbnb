/**
 * Búsqueda de Alojamientos
 *
 * Los usuarios deben poder realizar búsquedas de alojamientos en función de
 * diferentes criterios para encontrar el lugar que mejor se adapte a sus necesidades. Se espera:
 *
 * Un endpoint para listar alojamientos disponibles, con la posibilidad de aplicar filtros como:
 *
 * Ubicación (ciudad, país, coordenadas, etc.).
 *
 * Rango de precios.
 *
 * Cantidad de huéspedes permitidos.
 *
 * Características especiales (Wi-Fi, piscina, mascotas permitidas, etc.).
 *
 * Implementación de paginación para mejorar la eficiencia de las consultas.
 *
 */
import { Request, Response } from "express";
import { z } from "zod";

import { AlojamientoService } from "../services/alojamientoService";

import { NotFoundError } from "../errors/PrimitiveErrors.js";

import {
	alojamientoFilterSchema,
	objectIdStringSchema,
	paginationSchema,
	reservaSchema,
	zodGuardAllForErrors
} from "./zodSchemas/zodSchemas.js";
import { Reserva } from "src/models/entities/Reserva.js";

export type AlojamientoFilter = z.infer<typeof alojamientoFilterSchema>;
export type Pagination = z.infer<typeof paginationSchema>;

export class AlojamientoController {
	alojamientoService: AlojamientoService;

	constructor(alojamientoService: AlojamientoService) {
		this.alojamientoService = alojamientoService;
	}

	findDisponibles = async (req: Request, res: Response) => {
		const { page, limit, ...filterParams } = req.query;
		const resultPagination = paginationSchema.safeParse({
			page: page,
			limit: limit
		});
		const resultFilter = alojamientoFilterSchema.safeParse(filterParams);

		zodGuardAllForErrors([resultPagination, resultFilter]);

		const listaPaginadaAlojamientos = await this.alojamientoService.findAll(
			resultFilter.data,
			resultPagination.data
		);

		if (!listaPaginadaAlojamientos.data) {
			throw new NotFoundError(
				"No se encontraron alojamientos disponibles con los filtros especificados"
			);
		}

		return res.json(listaPaginadaAlojamientos);
	};

	findById = async (req: Request, res: Response) => {
		const resultId = objectIdStringSchema.safeParse(req.params.id);

		zodGuardAllForErrors([resultId]);

		const alojamiento = await this.alojamientoService.findById(
			resultId.data
		);
		const alojamientoDTO = this.alojamientoService.toDTO(alojamiento);

		return res.json(alojamientoDTO);
	};

	agregarReserva = async (req: Request, res: Response) => {
		const resultAlojamientoId = objectIdStringSchema.safeParse(
			req.params.id
		);
		const reserva = req.body.reserva;
		//TODO validar con zod el body de la reserva

		try {
			const alojamiento = await this.alojamientoService.findById(
				resultAlojamientoId.data
			);
			if (!alojamiento) {
				throw new NotFoundError(
					`Alojamiento con id ${resultAlojamientoId.data} no encontrado.`
				);
			}
			await this.alojamientoService.agregarReservas(reserva);
			res.status(200).json({
				message: "Reserva agregada correctamente."
			});
		} catch (error) {
			if (error instanceof NotFoundError) {
				return res.status(404).json({ error: error.message });
			}
			return res.status(500).json({
				error: "Error interno del servidor al agregar la reserva."
			});
		}
	};

	borrarReserva = async (req: Request, res: Response) => {
		const resultAlojamientoId = objectIdStringSchema.safeParse(
			req.params.id
		);
		const resultReservaId = objectIdStringSchema.safeParse(
			req.body.reservaId
		);

		zodGuardAllForErrors([resultAlojamientoId, resultReservaId]);

		try {
			const alojamiento = await this.alojamientoService.findById(
				resultAlojamientoId.data
			);
			if (!alojamiento) {
				throw new NotFoundError(
					`Alojamiento con id ${resultAlojamientoId.data} no encontrado.`
				);
			}
			await this.alojamientoService.borrarReservas(resultReservaId.data); // TODO ¿ no conviene un borrarReservaPorId ?
			res.status(200).json({ message: "Reserva borrada correctamente." });
		} catch (error) {
			if (error instanceof NotFoundError) {
				return res.status(404).json({ error: error.message });
			}
			return res.status(500).json({
				error: "Error interno del servidor al borrar la reserva."
			});
		}
	};

	modificarReservas = async (req: Request, res: Response) => {
		const resultAlojamientoId = objectIdStringSchema.safeParse(
			req.params.id
		);
		const resultReservaModificada = reservaSchema.safeParse(req.body);

		zodGuardAllForErrors([resultAlojamientoId, resultReservaModificada]);

		try {
			const alojamiento = await this.alojamientoService.findById(
				resultAlojamientoId.data
			);
			if (!alojamiento) {
				throw new NotFoundError(
					`Alojamiento con id ${resultAlojamientoId.data} no encontrado.`
				);
			}

			// TODO: acá hay que sacar los datos y construir correctamente la instancia de Reserva
			const reservaModificada = new Reserva(
				...resultReservaModificada.data
			);

			await this.alojamientoService.modificarReservas(reservaModificada);
			res.status(200).json({
				message: "Reserva modificada correctamente."
			});
		} catch (error) {
			if (error instanceof NotFoundError) {
				return res.status(404).json({ error: error.message });
			}
			return res.status(500).json({
				error: "Error interno del servidor al modificar la reserva."
			});
		}
	};
}
