import { Repository } from "./Repository.js";
import { Reserva } from "../entities/Reserva.js";
import { ReservaSchema } from "../schemas/reservaSchema.js";
import {Reservas} from "../entities/Reserva.js";



export class ReservaRepository implements Repository {
	unaVariable: any;
	model: any; //capaz podemos modificar unaVariable para que sea el model 

	constructor() {
		this.model= ReservaSchema;
		
	}
	async findById(idBuscado) {
		// Implementación de la lógica para encontrar una reserva por ID con mognoDb mongoose
		return this.model.find(c=>c._id===idBuscado).populate('huespedReservador').populate('alojamiento').populate('rangoFechas');


	}
	async crear(reserva) {
		// Implementación de la lógica para crear una nueva reserva con schemas de mongoose
		const nuevaReserva = new this.model(reserva);
		nuevaReserva.fechaAlta = new Date();
		nuevaReserva.estado = 'PENDIENTE';
		nuevaReserva.precioPorNoche = reserva.precioPorNoche;
		nuevaReserva.huespedReservador = reserva.huespedReservador;
		nuevaReserva.cantHuespedes = reserva.cantHuespedes;
		nuevaReserva.alojamiento = reserva.alojamiento;
		nuevaReserva.rangoFechas = reserva.rangoFechas;
		nuevaReserva.fechaInicio = reserva.rangoFechas.fechaInicio;
		nuevaReserva.fechaFin = reserva.rangoFechas.fechaFin;
		await nuevaReserva.save();
		return nuevaReserva.toDTO();
	}
	async borrar(reserva) {
		// Implementación de la lógica para eliminar una reserva
		const reservaEliminada = await this.model.findByIdAndDelete(reserva._id);
		return reservaEliminada.toDTO();

	}
	async update(reserva) {
		// Implementación de la lógica para actualizar una reserva
		const reservaActualizada = await this.model.findByIdAndUpdate(reserva._id, reserva, { new: true });
		return reservaActualizada.toDTO();
	}
	async findByUsuario(id): Promise<Reservas> {
		// Implementación de la lógica para encontrar todas las reservas
		const reservas = await this.model.find({ huespedReservador: id });
		return reservas;

	}
	
	
}
