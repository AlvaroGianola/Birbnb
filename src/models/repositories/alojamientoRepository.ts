import { Repository } from "./Repository.js";

export class AlojamientoRepository implements Repository {
	unaVariable: number;

	constructor(unParametro: number) {
		this.unaVariable = unParametro;
	}
}
