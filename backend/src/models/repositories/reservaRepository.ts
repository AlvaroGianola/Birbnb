import { Model } from "mongoose";
import { Reserva } from "../entities/Reserva.js";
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

	async create(reserva) {
		const doc = new this.model({
			...reserva,
			_id: reserva.id ? new ObjectId(reserva.id) : new ObjectId(), // Aseguramos que el ID sea un ObjectId si se proporciona
			fechaAlta: new Date(),
			estado: "PENDIENTE"
		});

		await doc.save();
		return doc.toDTO(); // Asegurate de que `toDTO()` exista o lo podés remover
	}

	async delete(reserva) {
		// Implementación de la lógica para eliminar una reserva
		const reservaEliminada = await this.model.findByIdAndDelete(reserva.id);
		return reservaEliminada.toDTO();
	}

	async update(reserva) {
		// Implementación de la lógica para actualizar una reserva
		const reservaActualizada = await this.model.findByIdAndUpdate(
			reserva.id,
			reserva,
			{ new: true }
		);
		return reservaActualizada.toDTO();
	}

	async findByUsuario(id): Promise<Reserva[]> {
		// Implementación de la lógica para encontrar todas las reservas
		const reservas = await this.model.find({ huespedReservador: id });
		return reservas;
	}
}
