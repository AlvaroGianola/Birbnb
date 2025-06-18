import { AppError } from "../errors/AppError";
import { InvalidPageOffsetError } from "../errors/InvalidPageOffsetError";

export function errorHandler(err: AppError, req, res, next) {
	const ErrorTypes = [InvalidPageOffsetError];

	for (const ErrorType of ErrorTypes) {
		if (err instanceof ErrorType) {
			return res.status(err.statusCode).json({
				status: err.status,
				message: err.message
			});
		}
	}

	return res.status(500).json({
		error: err.stack
	});

	next(err);
}
