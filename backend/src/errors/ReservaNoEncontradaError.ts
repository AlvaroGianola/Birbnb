import { NotFoundError } from "./PrimitiveErrors";

export class ReservaNoEncontradaError extends NotFoundError {
	constructor(message: string = "Reserva especificada no fue encontrada") {
		super(message);
	}
}
