import { EstadoReserva } from "../../models/entities/Reserva";
import { Caracteristica } from "../../models/entities/Alojamiento";
import { z } from "zod";
import { ZodValidationError } from "../../errors/ZodValidationError";

export function zodGuardForError(result: z.SafeParseReturnType<any, any>) {
	if (result.error) {
		throw new ZodValidationError(result.error);
	}
}

export function zodGuardAllForErrors(
	results: z.SafeParseReturnType<any, any>[]
) {
	results.forEach((result) => {
		zodGuardForError(result);
	});
}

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
// export const direccionSchema = z
// 	.object({
// 		calle: z.string(),
// 		altura: z.coerce.number(),
// 		ciudad: z.string(),
// 		lat: z.number(),
// 		long: z.number()
// 	})
// 	.strict();

export const ubicacionSchema = z.string(); // espera nombre de ciudad

// export const rangoPreciosSchema = z // si existe solo "min", entonces es desde "min" hasta el infinito, si existe solo "max", entonces entre 0 y "max".
// 	.object({
// 		min: z.coerce.number().nonnegative(),
// 		max: z.coerce.number().nonnegative()
// 	})
// 	.partial()
// 	.strict()
// 	.refine(
// 		(data) => {
// 			if (data.min !== undefined && data.max !== undefined) {
// 				return data.min <= data.max;
// 			}
// 			return true;
// 		},
// 		{
// 			message: "min must be less than or equal to max"
// 		}
// 	);

const caracteristicaEnumSchema = z.coerce
	.number()
	.pipe(z.nativeEnum(Caracteristica));

export const alojamientoFilterSchema = z
	.object({
		ubicacion: ubicacionSchema,
		// rangoPrecios: rangoPreciosSchema,
		precioMin: z.coerce.number().nonnegative(),
		precioMax: z.coerce.number().nonnegative(),
		cantHuespedesMax: z.coerce.number().min(1).nonnegative(),
		caracteristicas: z
			.array(caracteristicaEnumSchema)
			.or(caracteristicaEnumSchema)
	})
	.partial()
	.strict()
	.refine(
		(data) => {
			if (data.precioMin !== undefined && data.precioMax !== undefined) {
				return data.precioMin <= data.precioMax;
			}
			return true;
		},
		{
			message: "precioMin must be less than or equal to precioMax"
		}
	); // si el filter esta vacio, entonces se traen todos los elementos.

export const objectIdStringSchema = z.coerce
	.string()
	.regex(/^[a-fA-F0-9]{24}$/, {
		message: "Invalid ObjectId format"
	});

const rangoFechasSchema = z
	.object({
		fechaInicio: z.coerce.date(),
		fechaFin: z.coerce.date()
	})
	.refine((data) => data.fechaInicio < data.fechaFin, {
		message: "fechaInicio must be before fechaFin"
	});

// const usuarioSchema = z
// 	.object({
// 		id: objectIdStringSchema,
// 		nombre: z.string(),
// 		email: z.string().email(),
// 		tipo: z.nativeEnum(TipoUsuario)
// 	})
// 	.strict();

export const reservaSchema = z
	.object({
		fechaAlta: z.coerce.date(),
		huespedReservadorId: objectIdStringSchema,
		cantHuespedes: z.number().min(1),
		alojamientoId: objectIdStringSchema,
		rangoFechas: rangoFechasSchema,
		estado: z.nativeEnum(EstadoReserva),
		precioPorNoche: z.coerce.number().nonnegative()
	})
	.partial() // permite que algunos campos sean opcionales, como fechaAlta
	.strict();
