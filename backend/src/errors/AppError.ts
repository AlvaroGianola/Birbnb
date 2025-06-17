export class AppError extends Error {
	static STATUS_CODE = 500;
	static MESSAGE = "Internal Server Error";

	statusCode: number;
	status: string;
	//isOperational: boolean;

	constructor(message = AppError.MESSAGE, statusCode = AppError.STATUS_CODE) {
		super(message);
		this.statusCode = statusCode;
		this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
		//this.isOperational = true;

		Error.captureStackTrace(this, this.constructor);
	}
}
