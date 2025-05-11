import { Repository } from "./Repository";

export class AlojamientoRepository implements Repository {
	unaVariable: number;

	constructor(unParametro: number) {
		this.unaVariable = unParametro;
	}
}
