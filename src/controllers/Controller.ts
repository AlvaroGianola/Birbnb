import { Service } from "services/service";

export abstract class Controller {
	associatedService: Service;

	constructor(associatedService) {
		this.associatedService = associatedService;
	}
}
