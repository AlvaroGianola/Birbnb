class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche

    constructor(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, estado, precioPorNoche) {
        this.#fechaAlta = fechaAlta
        this.#huespedReservador = huespedReservador
        this.#cantHuespedes = cantHuespedes
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoFechas
        this.#estado = estado
        this.#precioPorNoche = precioPorNoche

        
    }

    actualizarEstado(nuevoEstado) {
        this.#estado = nuevoEstado
    }

    get estado() {
        return this.#estado
    }
    
}


const EstadoReserva = {
    PENDIENTE: "Pendiente",
    CONFIRMADA: "Confirmada",
    CANCELADA: "Cancelada",
}  

module.exports = { Reserva, EstadoReserva }