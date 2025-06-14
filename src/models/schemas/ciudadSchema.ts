import { Ciudad } from "../entities/Ciudad.js";
import mongoose from "mongoose";
import paisSchema from "./paisSchema.js";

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
