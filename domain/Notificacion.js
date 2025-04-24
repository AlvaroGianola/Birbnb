const { EstadoReserva } = require("./Reserva")
const { Date, getDate } = require("date-fns")

class Notificacion {

    #mensaje
    #usuario
    #fechaAlta
    #leida
    #fechaLeida

    constructor(mensaje, usuario, fechaAlta, leida, fechaLeida){
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta= fechaAlta
        this.#leida = leida
        this.#fechaLeida = fechaLeida
    }

    get mensaje() {
        return this.#mensaje
    }
    get usuario() {
        return this.#usuario;
    }
    get fechaAlta() {
        return this.#fechaAlta;
    }
    get leida() {
        return this.#leida;
    }
    get fechaLeida() {
        return this.#fechaLeida;
    }
}


class FactoryNotificacion {

    static _crearNotificacion(mensaje, receptorDeLaNotificacion) {
        return new Notificacion(mensaje, receptorDeLaNotificacion, getDate(), false, null);
    }

    static crearSegunReserva(reserva, motivo) {

        let nuevaNotificacion;
        let mensaje;

        let anfitrion = reserva.alojamiento.anfitrion;
        let huesped = reserva.huespedReservador;

        switch (reserva.estado) {
            case EstadoReserva.CANCELADA:
                mensaje = JSON.stringify({
                    estado: reserva.estado, // esto se va a leer del consumidor de la api para saber qué notifica sobre la reserva
                    anfitrion: anfitrion,
                    huesped: huesped,
                    motivo: motivo,
                    saludo: `Hola ${anfitrion.nombre}, la reserva del huesped "${huesped.nombre}" fue cancelada.`,
                });
                return FactoryNotificacion._crearNotificacion(mensaje, anfitrion);
            
            case EstadoReserva.CONFIRMADA:
                mensaje = JSON.stringify({
                    estado: reserva.estado,
                    anfitrion: anfitrion,
                    huesped: huesped,
                    motivo: motivo,
                    saludo: `Hola ${huesped.nombre}, tu reserva fue confirmada por el anfitrión "${anfitrion.nombre}" !`,
                });
                return FactoryNotificacion._crearNotificacion(mensaje, huesped);

            case EstadoReserva.PENDIENTE:
                let diaCheckIn = reserva.rangoFechas.fechaInicio
                let diaCheckOut = reserva.rangoFechas.fechaFin
                mensaje = JSON.stringify({
                    estado: reserva.estado,
                    anfitrion: anfitrion,
                    huesped: huesped,
                    alojamiento: reserva.alojamiento,
                    diaCheckIn: diaCheckIn,
                    diaCheckOut: diaCheckOut,
                    motivo: motivo,
                    saludo: `Hola ${anfitrion.nombre}, una solicitud de reserva acaba de ser realizada por "${huesped.nombre}".`,
                });
                return FactoryNotificacion._crearNotificacion(mensaje, anfitrion);

            default:

                break;
        }

        return nuevaNotificacion
    }
    
}


module.exports = {
    Notificacion,
    FactoryNotificacion
}