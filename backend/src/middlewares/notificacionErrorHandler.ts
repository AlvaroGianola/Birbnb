import { AppError } from "errors/AppError";

export function notificacionErrorHandler(err: AppError, req, res, next) {
	const ErrorTypes = [];

	for (const ErrorType of ErrorTypes) {
		if (err instanceof ErrorType) {
			return res.status(err.statusCode).json({
				status: err.status,
				message: err.message
			});
		}
	}

	return res.status(500).json({
		message: "Error interno del servidor",
		error: err.stack
	});

	next(err);
}
