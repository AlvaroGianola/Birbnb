export class AppError extends Error {
	statusCode;
	status;
	isOperational: boolean;
	constructor(message, statusCode) {
		super(message);
		this.statusCode = statusCode;
		this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
		this.isOperational = true;

		Error.captureStackTrace(this, this.constructor);
	}
}

export class NotFoundError extends AppError {
	constructor(message = "Recurso no encontrado") {
		super(message, 404);
	}
}

export class ValidationError extends AppError {
	constructor(message = "Datos de validación inválidos") {
		super(message, 400);
	}
}

export class ConflictError extends AppError {
	constructor(message = "Conflicto con el recurso existente") {
		super(message, 409);
	}
}

export class ErrorReservaYaConfirmada extends AppError {
	constructor(message = "Reserva ya confirmada") {
		super(message, 400);
	}
}

export class InternalServerError extends AppError {
	constructor(message = "Error interno del servidor") {
		super(message, 500);
	}
}
