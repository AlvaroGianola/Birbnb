import { Usuario } from "models/entities/Usuario";
import mongoose from "mongoose";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const usuarioSchema = new mongoose.Schema({
	nombre: {
		type: String,
		required: [true, "Debe ingresar un nombre"],
		validation: {
			validator: function (v) {
				return v.length > 3;
			},
			message: "Nombre de usuario debe tener más de 3 caracteres."
		}
	},
	email: {
		type: String,
		required: [true, "Debe ingresar un email."],
		unique: true,
		trim: true,
		lowercase: true,
		match: [emailRegex, "Ingrese un email válido."]
	},
	tipo: {
		type: Number,
		required: [
			true,
			"Se espera especificar un tipo de usuario. \n0: HUESPED, 1: ANFITRION"
		],
		min: 0,
		max: 1
	}
});

usuarioSchema.loadClass(Usuario);

export default usuarioSchema;

// export const DireccionModel = mongoose.model("Direccion", direccionSchema);
