import { Repository } from "models/repositories/Repository";

export interface Service {
	associatedRepository: Repository;
}
