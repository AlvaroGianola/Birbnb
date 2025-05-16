import { z } from "zod";
import { Caracteristica } from "models/entities/Alojamiento";

export const idTransform = z.string().transform((val, ctx) => {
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

export const ubicacionSchema = z.object({
	ciudad: z.string(),
	pais: z.string(),
	coordenadas: z.object({
		lat: z.number(),
		long: z.number()
	})
});
export const rangoPreciosSchema = z
	.object({
		min: z.number(),
		max: z.number()
	})
	.refine((data) => data.min <= data.max, {
		message: "min must be less than or equal to max"
	});

export const alojamientoFilterSchema = z
	.object({
		ubicacion: ubicacionSchema.optional(),
		rangoPrecios: rangoPreciosSchema.optional(),
		cantHuespedesPermitidos: z.number().optional(),
		caracteristicas: z.nativeEnum(Caracteristica).optional()
	})
	.refine(
		(data) =>
			Object.values(data).some(
				(value) => value !== undefined && value !== ""
			),
		{
			message: "At least one field must be provided"
		}
	);
