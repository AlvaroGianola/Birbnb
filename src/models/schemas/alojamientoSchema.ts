import { Alojamiento } from "models/entities/Alojamiento";
import mongoose from "mongoose";

const alojamientoSchema = new mongoose.Schema({
	// #nombre: string;
	// #descripcion: string;
	// #precioPorNoche: number;
	// #moneda: Moneda;
	// #horarioCheckIn: string;
	// #horarioCheckOut: string;
	// #direccion: Direccion;
	// #cantHuespedesMax: number;
	// #caracteristicas: Caracteristica[] = [];
	// #reservas: Reserva[] = [];
	// #fotos: Foto[] = [];
    nombre: {
		type: String,
		required: true,
		trim: true
	},
	descripcion: String,
	precioPorNoche: Number,
	moneda: Moneda,
	horarioCheckIn: String,
	horarioCheckOut: String,
	direccion: Direccion,
	cantHuespedesMax: Number,
	caracteristicas: Caracteristica[],
	reservas: Reserva[],
	fotos: Foto[],
}, {
	timestamps: true,
	collection: "alojamiento"
});

alojamientoSchema.loadClass(Alojamiento);

export const AlojamientoModel = mongoose.model("Alojamiento", alojamientoSchema);

