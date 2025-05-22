import { Repository } from "models/repositories/Repository";

export abstract class Service {
	associatedRepository: Repository;

	constructor(associatedRepository: Repository) {
		this.associatedRepository = associatedRepository;
	}
}
