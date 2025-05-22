import { Service } from "services/service.js";

export abstract class Controller  {
	associatedService: Service;

	constructor(associatedService) {
		this.associatedService = associatedService;
	}

	

}
