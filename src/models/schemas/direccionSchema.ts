import { Ciudad } from "models/entities/Ciudad";
import { Direccion } from "models/entities/Direccion";
import mongoose from "mongoose";
import ciudadSchema from "./ciudadSchema";

const direccionSchema = new mongoose.Schema({
	calle: {
		type: String,
		required: true
	},
	altura: {
		type: Number,
		required: true,
		min: 0
	},
	ciudad: {
		type: ciudadSchema,
		required: true
	},
	latitud: {
		type: Number,
		required: true
	},
	longitud: {
		type: Number,
		required: true
	}
});

direccionSchema.loadClass(Direccion);

export default direccionSchema;

// export const DireccionModel = mongoose.model("Direccion", direccionSchema);
