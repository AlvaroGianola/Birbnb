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

import { AlojamientoService } from "services/alojamientoService";
import { Controller } from "./Controller";
// import { alojamientoFilterSchema } from "schemas/alojamiento.schemas";
import { Caracteristica } from "models/entities/Alojamiento";

const paginationSchema = z.object({
	page: z.coerce
		.number()
		.nonnegative()
		.refine((val) => !isNaN(val), {
			message: "page muste be a number"
		}),
	limit: z.coerce
		.number()
		.min(1)
		.refine((val) => !isNaN(val), {
			message: "limit must be a number"
		})
});
//.refine((data) => data.page < data.limit, {
//	message: "limit value must be greater than page value"
//});

// la ubicacion o es por direccion ciudad pais, o por latitud y longitud
const ubicacionSchema = z.union([
	z.object({
		direccion: z.string(),
		ciudad: z.string(),
		pais: z.string()
	}),
	z.object({
		lat: z.number(),
		long: z.number()
	})
]);

const rangoPreciosSchema = z
	.object({
		min: z.number().nonnegative(),
		max: z.number().nonnegative()
	})
	.refine((data) => data.min <= data.max, {
		message: "min must be less than or equal to max"
	});

const alojamientoFilterSchema = z
	.object({
		ubicacion: ubicacionSchema.optional(),
		rangoPrecios: rangoPreciosSchema.optional(),
		cantHuespedesPermitidos: z.number().min(1).optional(),
		caracteristicas: z.array(z.nativeEnum(Caracteristica)).optional()
	})
	.refine(
		(data) => Object.values(data).some((value) => value !== undefined),
		{
			message: "At least one field must be provided"
		}
	);

export type AlojamientoFilter = z.infer<typeof alojamientoFilterSchema>;
export type Pagination = z.infer<typeof paginationSchema>;

export class AlojamientoController {
	alojamientoService: AlojamientoService;

	constructor(alojamientoService: AlojamientoService) {
		this.alojamientoService = alojamientoService;
	}

	findDisponibles = (req: Request, res: Response) => {
		const resultPagination = paginationSchema.safeParse(req.query);
		// const resultId = idTransform.safeParse(req.params.id);
		const resultFilter = alojamientoFilterSchema.safeParse(req.body.filter);

		if (resultPagination.error) {
			res.status(400).json(resultPagination.error.issues);
			return;
		}
		if (resultFilter.error) {
			res.status(400).json(resultFilter.error.issues);
			return;
		}

		const listaPaginadaAlojamientos = this.alojamientoService.findByFilter(
			resultFilter.data,
			resultPagination.data
		);

		if (!listaPaginadaAlojamientos.data) {
			return res
				.status(404)
				.json({ error: "No hay alojamientos disponibles" });
		}

		res.json(listaPaginadaAlojamientos);
	};
}
