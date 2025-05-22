import { Repository } from "./Repository.js";

export class AlojamientoRepository implements Repository {
	unaVariable: any;

	constructor(unParametro: any) {
		this.unaVariable = unParametro;
	}
}
