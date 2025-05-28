import mongoose from "mongoose";
import { Reserva } from "../entities/Reserva.js";

export const reservaSchema = new mongoose.Schema(
	{
		/*
    #fechaAlta;
    #huespedReservador;
    #cantHuespedes;
    #alojamiento;
    #rangoFechas: RangoFechas;
    #estado;
    #precioPorNoche;
    */ 	
		 _id: {
    	type: mongoose.Schema.Types.ObjectId,
   		default: () => new mongoose.Types.ObjectId(),
    	alias: "id" 
  		},
		fechaAlta: {
			type: Date,
			default: Date.now
		},
		huespedReservador: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Usuario",
			required: true
		},
		cantHuespedes: {
			type: Number,
			required: true,
			min: 1
		},
		alojamiento: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Alojamiento",
			required: true
		},
		rangoFechas: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "RangoFechas",
			required: true
		},
		estado: {
			type: String,
			enum: ["PENDIENTE", "CONFIRMADA", "CANCELADA"],
			default: "PENDIENTE"
		},
		precioPorNoche: {
			type: Number,
			required: true,
			min: 0
		}
	},
	{
		timestamps: true,
		collection: "reservas"
	}
);

// Vincular la clase Reserva con el schema
reservaSchema.loadClass(Reserva);

export const ReservaModel = mongoose.model("Reserva", reservaSchema);
