import { Ciudad } from "models/entities/Ciudad";
import mongoose from "mongoose";
import paisSchema from "./paisSchema";

const ciudadSchema = new mongoose.Schema({
	nombre: {
		type: String,
		required: true
	},
	pais: {
		type: paisSchema,
		required: true
	}
});

ciudadSchema.loadClass(Ciudad);

export default ciudadSchema;

// export const DireccionModel = mongoose.model("Direccion", direccionSchema);
