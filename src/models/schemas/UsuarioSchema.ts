import { TipoUsuario, Usuario } from "../entities/Usuario.js";
import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String
    },
    email: {
        type: String
    },
    tipo: {
        type: TipoUsuario
    }
},
{
    timestamps: true,
    collection: 'usuarios'
})

usuarioSchema.loadClass(Usuario)

export const UsuarioModel = mongoose.model('usuario', usuarioSchema); 