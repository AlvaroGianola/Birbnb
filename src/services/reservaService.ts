import { ReservaRepository } from "models/repositories/reservaRepository";
import { Service } from "./service";

export class ReservaService implements Service {
	associatedRepository: ReservaRepository;

	constructor(associatedRepository: ReservaRepository) {
		this.associatedRepository = associatedRepository;
	}
}
