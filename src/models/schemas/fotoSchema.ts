import { Foto } from "models/entities/Foto";
import mongoose from "mongoose";

const fotoSchema = new mongoose.Schema({
    descripcion: {
        type: String,
        required: false
    },
	path: {
        type: String,
        required: true
    }
});

fotoSchema.loadClass(Foto);

export default fotoSchema;

// export const DireccionModel = mongoose.model("Direccion", direccionSchema);
