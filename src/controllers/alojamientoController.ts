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
import { infer, z } from "zod";

import { AlojamientoService } from "services/alojamientoService";
import { Controller } from "./Controller";
// import { alojamientoFilterSchema } from "schemas/alojamiento.schemas";
import { Caracteristica } from "models/entities/Alojamiento";

const pageTransform = z.string().transform((val, ctx) => {
	const num = Number(val);
	if (isNaN(num)) {
		ctx.addIssue({
			code: "invalid_type",
			expected: "number",
			received: typeof val,
			message: "id must be a number"
		});
		return z.NEVER;
	}
	return num;
});

const limitTransform = z.string().transform((val, ctx) => {
	const num = Number(val);
	if (isNaN(num)) {
		ctx.addIssue({
			code: "invalid_type",
			expected: "number",
			received: typeof val,
			message: "id must be a number"
		});
		return z.NEVER;
	}
	return num;
});

const paginationSchema = z.object({
	page: z.number().nonnegative(),
	limit: z.number().min(1)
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

export type alojamientoFilter = z.infer<typeof alojamientoFilterSchema>;

export class AlojamientoController extends Controller {
	associatedService: AlojamientoService;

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

		const listaPaginadaAlojamientos = this.associatedService.findByFilter(
			resultFilter,
			resultPagination
		);

		if (!listaPaginadaAlojamientos.data) {
			return res
				.status(404)
				.json({ error: "No hay alojamientos disponibles" });
		}

		res.json(listaPaginadaAlojamientos);
	};
}
