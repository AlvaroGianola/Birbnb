import { Alojamiento } from "../entities/Alojamiento.js";
import mongoose from "mongoose";
import direccionSchema from "./direccionSchema.js";
import fotoSchema from "./fotoSchema.js";
import { usuarioSchema } from "./usuarioSchema.js";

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
		anfitrion: {
			type: usuarioSchema,
			required: true,
			trim: true
		},
		nombre: {
			type: String,
			required: true,
			trim: true,
			validation: {
				validator: function (v) {
					return v.length > 5;
				},
				message: "Nombre de alojamiento debe tener más de 5 caracteres."
			}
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
			required: [
				true,
				"Se espera especificar un tipo de moneda. \n0: DOLAR_USA, 1: PESO_ARG, 2: REALES"
			],
			validate: {
				validator: function (v) {
					return v >= 0 && v <= 2;
				},
				message: "Solo valores entre 0 y 2."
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
					"El horario de check-out debe ser mayor que el de check-in."
			}
		},
		direccion: {
			type: direccionSchema,
			required: true,
			unique: true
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
			type: [mongoose.Schema.Types.ObjectId],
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
