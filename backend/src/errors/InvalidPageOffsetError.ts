import { ValidationError } from "./PrimitiveErrors";

export class InvalidPageOffsetError extends ValidationError {
	constructor(message: string = "Page offset is out of range") {
		super(message);
	}
}
