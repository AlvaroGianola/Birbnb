import { Pais } from "models/entities/Pais";
import mongoose from "mongoose";

const paisSchema = new mongoose.Schema({
	nombre: {
		type: String,
		required: true
	}
});

paisSchema.loadClass(Pais);

export default paisSchema;

// export const DireccionModel = mongoose.model("Direccion", direccionSchema);
