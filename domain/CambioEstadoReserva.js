const { FactoryNotificacion } = require("./Notificacion")

class CambioEstadoReserva { // una peticion de cambio de estado de reserva
    #fecha
    #estado
    #reserva
    #motivo
    #usuario

    constructor(fecha, estado, reserva, motivo, usuario) {
        this.#fecha = fecha
        this.#estado = estado
        this.#reserva = reserva
        this.#motivo = motivo
        this.#usuario = usuario

        this.#reserva.actualizarEstado(estado)
        let notificacion = FactoryNotificacion.crearSegunReserva(reserva, motivo)

        this.enviarNotificacion(notificacion, this.#usuario)
    }

    enviarNotificacion(notificacion, usuario) {
        let email = usuario.email
        let mensaje = notificacion.mensaje
        // enviar email al usuario
        console.log(mensaje)
    }

    get fecha() {
        return this.#fecha
    }
    get estado() {
        return this.#estado
    }
    get reserva() {
        return this.#reserva
    }
    get motivo() {
        return this.#motivo
    }
    get usuario() {
        return this.#usuario
    }
}

module.exports = { CambioEstadoReserva }