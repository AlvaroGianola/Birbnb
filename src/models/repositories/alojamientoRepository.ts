import { Alojamiento, Caracteristica } from "models/entities/Alojamiento";
import { Repository } from "./Repository";

export class AlojamientoRepository implements Repository {
	model: number;

	constructor() {
		this.model = AlojamientoModel;
	}

	findBy(filter: AlojamientoFilter) {
		this.model.find(filter);
		throw new Error("Method not implemented.");
	}

	save() {
		throw new Error("Method not implemented.");
	}

	deleteById(alojamiento: Alojamiento) {
		throw new Error("Method not implemented.");
	}
}
