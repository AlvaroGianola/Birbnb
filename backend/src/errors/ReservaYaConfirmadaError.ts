import { ConflictError } from "./PrimitiveErrors";

export class ReservaYaConfirmadaError extends ConflictError {
	constructor(message: string = "Reserva ya confirmada") {
		super(message);
	}
}
