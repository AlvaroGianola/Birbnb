import { Ciudad } from "models/entities/Ciudad";
import mongoose from "mongoose";

const ciudadSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    pais: {
        type: String,
        required: true
    }
});

ciudadSchema.loadClass(Ciudad);

export default ciudadSchema;

// export const DireccionModel = mongoose.model("Direccion", direccionSchema);
