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

import { AlojamientoService } from "src/services/alojamientoService";

// import { alojamientoFilterSchema } from "schemas/alojamiento.schemas";
import { Caracteristica } from "src/models/entities/Alojamiento.js";

import { NotFoundError } from "src/errors/PrimitiveErrors.js";

const paginationSchema = z.object({
	page: z.coerce
		.number()
		.min(1)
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
const direccionSchema = z.object({
	calle: z.string(),
	altura: z.coerce.number(),
	ciudad: z.string(),
	lat: z.number(),
	long: z.number()
});

const rangoPreciosSchema = z
	.object({
		min: z.coerce.number().nonnegative(),
		max: z.coerce.number().nonnegative()
	})
	.refine((data) => data.min <= data.max, {
		message: "min must be less than or equal to max"
	});

const alojamientoFilterSchema = z.object({
	direccion: direccionSchema.optional(),
	rangoPrecios: rangoPreciosSchema.optional(),
	cantHuespedesMax: z.number().min(1).optional(),
	caracteristicas: z.array(z.nativeEnum(Caracteristica)).optional()
}); // si el filter esta vacio, entonces se traen todos los elementos.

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
		const resultPagination = paginationSchema.safeParse(req.query);
		const resultFilter = alojamientoFilterSchema.safeParse(req.body.filter);

		// TODO: poner todos los filtros en query params

		// if (resultPagination.error) {
		// 	return res.status(400).json(resultPagination.error.issues);
		// }
		// if (resultFilter.error) {
		// 	return res.status(400).json(resultFilter.error.issues);
		// }

		const listaPaginadaAlojamientos = await this.alojamientoService.findAll(
			resultFilter.data,
			resultPagination.data
		);

		if (!listaPaginadaAlojamientos.data) {
			throw new NotFoundError(
				"No se encontraron alojamientos disponibles con los filtros especificados"
			);
		}

		res.json(listaPaginadaAlojamientos);
	};
}
