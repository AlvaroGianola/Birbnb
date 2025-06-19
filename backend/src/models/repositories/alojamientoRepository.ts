import { Alojamiento } from "../entities/Alojamiento.js";
import { AlojamientoFilter } from "../../controllers/alojamientoController.js";
import { AlojamientoModel } from "../schemas/alojamientoSchema.js";
import { Model } from "mongoose";

export class AlojamientoRepository {
	model: Model<any>;

	constructor() {
		this.model = AlojamientoModel;
	}

	async findAll(filter: AlojamientoFilter): Promise<Alojamiento[] | null> {
		const query: any = {}; // a continuacion juntamos queries

		if (filter.direccion) {
			query.direccion = filter.direccion;
		}
		if (filter.rangoPrecios) {
			query.precioPorNoche = {
				$gte: filter.rangoPrecios.min,
				$lte: filter.rangoPrecios.max
			};
		}
		if (filter.cantHuespedesMax) {
			query.cantHuespedesMax = filter.cantHuespedesMax;
		}
		if (filter.caracteristicas) {
			query.caracteristicas = { $all: filter.caracteristicas };
		}

		return this.model.find(query).populate("reservas");
	}

	async findById(id: string): Promise<Alojamiento | null> {
		return this.model.findById(id).populate("reservas");
	}

	async save(alojamiento: Alojamiento) {
		if (alojamiento.id) {
			// si ya tiene un id asignado significa que ya existe en la BD, entonces se trata de una actualizacion
			return this.model.findByIdAndUpdate();
		} else {
			const nuevoAlojamiento = new this.model(alojamiento);
			const alojamientoGuardado = await nuevoAlojamiento.save(); // devuelve una instancia de Alojamiento
			alojamientoGuardado.reservas = [];
			return alojamientoGuardado;
		}
	}

	async deleteById(alojamiento: Alojamiento) {
		const resultado = await this.model.findByIdAndDelete(alojamiento.id);
		// TODO: eliminar las Reservas hechas para el Alojamiento eleiminado, no tienen razón de existir sin el Alojamiento.
		return resultado !== null;
	}
}
