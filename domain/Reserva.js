class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche

    constructor(huespedReservador, cantHuespedes, alojamiento, rangoFechas, estado, precioPorNoche) {
        this.#fechaAlta = new Date()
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
    get alojamiento() {
        return this.#alojamiento
    }
    get rangoFechas() {
        return this.#rangoFechas
    }
    get huespedReservador() {
        return this.#huespedReservador
    }
    

    toJson(){
        return {
            fechaAlta: this.#fechaAlta,
            huespedReservador: this.#huespedReservador?.nombre,
            cantHuespedes: this.#cantHuespedes,
            alojamiento: this.#alojamiento.toJson(),
            rangoFechas: this.#rangoFechas.toJson(),
            estado: this.#estado,
            precioPorNoche: this.#precioPorNoche,
        }
    }
}



const EstadoReserva = {
    PENDIENTE: "Pendiente",
    CONFIRMADA: "Confirmada",
    CANCELADA: "Cancelada",
}  

module.exports = { Reserva, EstadoReserva }