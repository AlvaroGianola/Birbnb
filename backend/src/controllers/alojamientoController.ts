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
import { ZodValidationError } from "../errors/ZodValidationError.js";

import {
	alojamientoFilterSchema,
	objectIdStringSchema,
	paginationSchema
} from "./zodSchemas/zodSchemas.js";

export type AlojamientoFilter = z.infer<typeof alojamientoFilterSchema>;
export type Pagination = z.infer<typeof paginationSchema>;

export class AlojamientoController {
	alojamientoService: AlojamientoService;

	constructor(alojamientoService: AlojamientoService) {
		this.alojamientoService = alojamientoService;
	}
	/* Código innecesario. Lo dejo por si acaso.
	configureRoutes(app: Express) {
		app.get("/alojamientos", this.findDisponibles.bind(this)); // para GET con filtros por query o body
		// podés agregar más rutas aquí como POST, DELETE, etc.
	}*/

	findDisponibles = async (req: Request, res: Response) => {
		const { page, limit, ...filterParams } = req.query;
		const resultPagination = paginationSchema.safeParse({
			page: page,
			limit: limit
		});
		const resultFilter = alojamientoFilterSchema.safeParse(filterParams);

		if (resultPagination.error) {
			throw new ZodValidationError(resultPagination.error);
			return res.status(400).json(resultPagination.error.issues);
		}
		if (resultFilter.error) {
			throw new ZodValidationError(resultFilter.error);
			return res.status(400).json(resultFilter.error.issues);
		}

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
		
		if (resultId.error) {
			throw new ZodValidationError(resultId.error);
			return res.status(400).json(resultId.error.issues);
		}
		const alojamiento = await this.alojamientoService.findById(resultId.data)

		return res.json(alojamiento);
	};
}
