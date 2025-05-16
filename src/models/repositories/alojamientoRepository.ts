import { Alojamiento, Caracteristica } from "models/entities/Alojamiento";
import { Repository } from "./Repository";

export class AlojamientoRepository implements Repository {
	findBy(filter: {
		ubicacion?:
			| { direccion?: string; ciudad?: string; pais?: string }
			| { lat?: number; long?: number };
		rangoPrecios?: { min?: number; max?: number };
		cantHuespedesPermitidos?: number;
		caracteristicas?: Caracteristica[];
	}): Alojamiento[] {
		throw new Error("Method not implemented.");
	}
	unaVariable: number;

	constructor(unParametro: number) {
		this.unaVariable = unParametro;
	}
}
