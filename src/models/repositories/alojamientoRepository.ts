import { Alojamiento, Caracteristica } from "models/entities/Alojamiento";
import { Repository } from "./Repository";
import { AlojamientoFilter } from "controllers/alojamientoController";
import { AlojamientoModel } from "models/schemas/alojamientoSchema";
import { Model } from "mongoose";

export class AlojamientoRepository {
	model;

	constructor() {
		this.model = AlojamientoModel;
	}

	async findAll(): Promise<Alojamiento[]> {
		return this.model.find();
	}

	async findAllBy(filter: AlojamientoFilter) {
		this.model.find(filter);
	}

	async save(alojamiento: Alojamiento) {
		if (alojamiento.id) {
			// si ya tiene un id asignado significa que ya existe en la BD, entonces se trata de una actualizacion
			this.model.findByIdAndUpdate();
		} else {
			const nuevoAlojamiento = this.model(alojamiento);
			const instanciaAlojamiento = await nuevoAlojamiento.save();
			instanciaAlojamiento.
		}
	}

	async deleteById(alojamiento: Alojamiento) {
		const resultado = await this.model.findByIdAndDelete(alojamiento.id);
		return resultado !== null;
	}
}
