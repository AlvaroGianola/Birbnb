import { Alojamiento, Caracteristica } from "models/entities/Alojamiento";
import { Repository } from "./Repository";
import { AlojamientoFilter } from "controllers/alojamientoController";

export class AlojamientoRepository {
	model: number;

	// constructor() {
	// 	this.model = AlojamientoModel;
	// }

	findAllBy(filter: AlojamientoFilter): Alojamiento[] {
		//this.model.find(filter);
		throw new Error("Method not implemented.");
	}

	save() {
		throw new Error("Method not implemented.");
	}

	deleteById(alojamiento: Alojamiento) {
		throw new Error("Method not implemented.");
	}
}
