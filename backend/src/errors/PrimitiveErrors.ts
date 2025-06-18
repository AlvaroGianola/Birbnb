import { AppError } from "./AppError";

export class ValidationError extends AppError {
	constructor(message: string = "Datos de validación inválidos") {
		super(message, 400);
	}
}

export class NotFoundError extends AppError {
	constructor(message: string = "Recurso no encontrado") {
		super(message, 404);
	}
}

export class ConflictError extends AppError {
	constructor(message: string = "Conflicto con el recurso existente") {
		super(message, 409);
	}
}
