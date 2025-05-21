import { Ciudad } from "models/entities/Ciudad";
import { Direccion } from "models/entities/Direccion";
import mongoose from "mongoose";

const direccionSchema = new mongoose.Schema({
	calle: String,
	altura: Number,
	ciudad: Ciudad,
	latitud: Number,
	longitud: Number
});

direccionSchema.loadClass(Direccion);

export const DireccionModel = mongoose.model("Direccion", direccionSchema);
