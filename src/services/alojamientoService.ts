import { AlojamientoRepository } from "models/repositories/alojamientoRepository";
import { Service } from "./service";

export class AlojamientoService implements Service {
	associatedRepository: AlojamientoRepository;

	constructor(associatedRepository: AlojamientoRepository) {
		this.associatedRepository = associatedRepository;
	}
}
