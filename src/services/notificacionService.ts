import { NotificacionRepository } from "models/repositories/notificacionRepository";
import { Service } from "./service";

export class NotificacionService implements Service {
	associatedRepository: NotificacionRepository;

	constructor(associatedRepository: NotificacionRepository) {
		this.associatedRepository = associatedRepository;
	}
}
