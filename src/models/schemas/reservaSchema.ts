import mongoose from 'mongoose';
import { EstadoReserva, Reserva } from '../entities/Reserva.js';

export const ReservaSchema = new mongoose.Schema({
    /*
    #fechaAlta;
    #huespedReservador;
    #cantHuespedes;
    #alojamiento;
    #rangoFechas: RangoFechas;
    #estado;
    #precioPorNoche;
    */
    fechaAlta: {
        type: Date,
        default: Date.now
    },
    huespedReservador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'usuarioShcema',
        required: true
    },
    cantHuespedes: {
        type: Number,
        required: true,
    },
    alojamiento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'alojamientoSchema',
        required: true
    },
    rangoFechas: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RangoFechas',
        required: true
    },
    estado: {
        type: String,
        enum: EstadoReserva,
        default: 'PENDIENTE'
    },
    precioPorNoche: {
        type: Number,
        required: true
    },
}, 
{
    timestamps: true,
    collection: 'reservas'
});

// Vincular la clase Reserva con el schema
ReservaSchema.loadClass(Reserva);
export const ReservaModel = mongoose.model('Reserva', ReservaSchema);