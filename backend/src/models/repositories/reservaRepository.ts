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
			console.log("Nueva reserva a guardar:", nuevaReserva);
			console.log("Tipo de estado:", typeof nuevaReserva.estado);

			let reservaGuardada
			try {
				reservaGuardada = await nuevaReserva.save();
				console.log("Reserva guardada:", reservaGuardada);
			} catch (error) {
				console.error("Error al guardar la reserva:", error);
				throw new Error("Error al guardar la reserva");
				
			}
			
			return reservaGuardada;
		}
	}

	async cancel(reserva) {
		reserva.estado = EstadoReserva.CANCELADA;
		return this.save(reserva);
	}

	async findByUsuario(id): Promise<Reserva[]> {
		// Implementación de la lógica para encontrar todas las reservas
		const reservas = await this.model.find({ huespedReservador: id });
		return reservas;
	}
}
