import { Notificacion } from "../../models/entities/Notificacion.js";
import mongoose from "mongoose";


const notificacionSchema = new mongoose.Schema({
    mensaje: {
        type: String,
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    fechaAlta: {
        type: Date
    },
    leida: {
        type: Boolean,
        required: true
    },
    fechaLeida: {
        type: Date
    }
},
{
    timestamps: true,
    collection: 'notificaciones'
})

notificacionSchema.loadClass(Notificacion)

export const NotificacionModel = mongoose.model('Notificacion', notificacionSchema); 