import { Alojamiento } from "models/entities/Alojamiento";
import mongoose from "mongoose";
import direccionSchema from "./direccionSchema";
import fotoSchema from "./fotoSchema";

const alojamientoSchema = new mongoose.Schema(
	{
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
		anfitrion: Usuario,
		nombre: {
			type: String,
			required: true,
			trim: true
		},
		descripcion: {
			type: String,
			required: false
		},
		precioPorNoche: {
			type: Number,
			required: true,
			min: 0
		},
		moneda: {
			type: Number,
			required: true,
			validate: {
				validator: function (v) {
					return v >= 0 && v <= 2;
				},
				message: "solo valores entre 0 y 2"
			}
		},
		horarioCheckIn: {
			type: String,
			required: true,
			trim: true
		},
		horarioCheckOut: {
			type: String,
			required: true,
			trim: true,
			validate: {
				validator: function (v) {
					return this.horarioCheckIn < v;
				},
				message:
					"el horario de check-out debe ser mayor que el de check-in"
			}
		},
		direccion: {
			type: direccionSchema,
			required: true
		},
		cantHuespedesMax: {
			type: Number,
			required: true,
			min: 1
		},
		caracteristicas: {
			type: [Number],
			required: true
		},
		reservas: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Reserva",
			default: []
		},
		fotos: {
			type: [fotoSchema],
			required: false,
			default: []
		}
	},
	{
		timestamps: true,
		collection: "alojamientos"
	}
);

alojamientoSchema.loadClass(Alojamiento);

export const AlojamientoModel = mongoose.model(
	"Alojamiento",
	alojamientoSchema
);
