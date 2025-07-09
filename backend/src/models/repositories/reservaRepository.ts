import { Model } from "mongoose";
import { EstadoReserva, Reserva } from "../entities/Reserva.js";
import { ReservaModel } from "../schemas/reservaSchema.js";
import { ObjectId } from "mongodb";

export class ReservaRepository {
	model: Model<any>; //capaz podemos modificar unaVariable para que sea el model

	constructor() {
		this.model = ReservaModel;
	}

	async findById(idBuscado) {
		// Implementación de la lógica para encontrar una reserva por ID con mognoDb mongoose
		return await this.model
			.findById(idBuscado)
			.populate("huespedReservador")
			.populate("alojamiento")
			.populate("rangoFechas");
	}

	async save(reserva) {
		if (reserva.id) {
			const reservaActualizada = await this.model.findByIdAndUpdate(
				reserva.id,
				reserva,
				{ new: true, runValidators: true }
			);

			return reservaActualizada;
		} else {
			const nuevaReserva = new this.model(reserva);
			let reservaGuardada = await nuevaReserva.save();
			
			return reservaGuardada;
		}
	}

	async findByUsuario(id): Promise<Reserva[]> {
		// Implementación de la lógica para encontrar todas las reservas
		const reservas = await this.model.find({ huespedReservador: id });
		return reservas;
	}
}
