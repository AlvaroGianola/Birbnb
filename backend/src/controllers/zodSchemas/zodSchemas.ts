import { Caracteristica } from "../../models/entities/Alojamiento";
import { z } from "zod";

export const paginationSchema = z.object({
	page: z.coerce
		.number()
		.min(1)
		.nonnegative()
		.refine((val) => !isNaN(val), {
			message: "page must be a number"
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
export const direccionSchema = z
	.object({
		calle: z.string(),
		altura: z.coerce.number(),
		ciudad: z.string(),
		lat: z.number(),
		long: z.number()
	})
	.strict();

export const rangoPreciosSchema = z // si existe solo "min", entonces es desde "min" hasta el infinito, si existe solo "max", entonces entre 0 y "max".
	.object({
		min: z.coerce.number().nonnegative(),
		max: z.coerce.number().nonnegative()
	})
	.partial()
	.strict()
	.refine(
		(data) => {
			if (data.min !== undefined && data.max !== undefined) {
				return data.min <= data.max;
			}
			return true;
		},
		{
			message: "min must be less than or equal to max"
		}
	);

export const alojamientoFilterSchema = z
	.object({
		direccion: direccionSchema,
		precioMin: z.coerce.number().nonnegative(),
		precioMax: z.coerce.number().nonnegative(),
		cantHuespedesMax: z.number().min(1),
		caracteristicas: z.array(z.nativeEnum(Caracteristica))
	})
	.partial()
	.strict(); // si el filter esta vacio, entonces se traen todos los elementos.

export const objectIdStringSchema = z.coerce
	.string()
	.regex(/^[a-fA-F0-9]{24}$/, {
		message: "Invalid ObjectId format"
	});
