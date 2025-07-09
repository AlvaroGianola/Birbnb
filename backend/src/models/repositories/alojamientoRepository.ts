import { Alojamiento, Caracteristica } from "../entities/Alojamiento.js";
import { AlojamientoFilter } from "../../controllers/alojamientoController.js";
import { AlojamientoModel } from "../schemas/alojamientoSchema.js";
import { Model } from "mongoose";

export class AlojamientoRepository {
	model: Model<any>;

	constructor() {
		this.model = AlojamientoModel;
	}

	async findByName(nombre: string): Promise<Alojamiento | null> {
		return await this.model.findOne({ nombre }).populate("reservas");
	}

	async findAll(filter: AlojamientoFilter): Promise<Alojamiento[] | null> {
		const query: any = {}; // a continuacion juntamos queries

		if (filter.ubicacion) {
			query["direccion.ciudad.nombre"] = filter.ubicacion;
		}
		if (filter.precioMin) {
			query.precioPorNoche = {
				$gte: filter.precioMin
			};
		}
		if (filter.precioMax) {
			query.precioPorNoche = {
				...query.precioPorNoche,
				$lte: filter.precioMax
			};
		}
		if (filter.cantHuespedesMax) {
			query.cantHuespedesMax = { $gte: filter.cantHuespedesMax };
		}

		console.log("filter.caracteristicas:", filter.caracteristicas);

		if (!(filter.caracteristicas === undefined)) {
			if (!Array.isArray(filter.caracteristicas)) {
				filter.caracteristicas = Array.of(filter.caracteristicas);
			}

			console.log(
				"filter.caracteristicas (true):",
				filter.caracteristicas
			);

			query.caracteristicas = { $all: filter.caracteristicas };
		}

		return await this.model.find(query).populate("reservas");
	}

	async findById(id: string): Promise<Alojamiento | null> {
		return await this.model.findById(id).populate("reservas");
	}

	async save(alojamiento: Alojamiento): Promise<Alojamiento | null> {
		const query = alojamiento.id
			? { _id: alojamiento.id } // usa el id del alojamiento si ya existe
			: { _id: new this.model()._id }; // crea un nuevo id si no existe

		return await this.model
			.findByIdAndUpdate(query, alojamiento, {
				new: false, // devuelve el documento antes de la actualización
				upsert: true,
				runValidators: true
			})
			.populate("reservas");
	}

	async deleteById(alojamiento: Alojamiento) {
		const resultado = await this.model.findByIdAndDelete(alojamiento.id);
		// TODO: eliminar las Reservas hechas para el Alojamiento eleiminado, no tienen razón de existir sin el Alojamiento.
		return resultado !== null;
	}
}
