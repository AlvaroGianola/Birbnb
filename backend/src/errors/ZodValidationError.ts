import { z } from "zod";
import { ValidationError } from "./PrimitiveErrors";

export class ZodValidationError extends ValidationError {
	constructor(zodError: z.ZodError) {
		super(
			"Error de validación de filtros: \n" +
				JSON.stringify(zodError.issues)
		);
	}
}
