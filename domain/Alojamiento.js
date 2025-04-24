const { EstadoReserva } = require("./Reserva")

class Alojamiento {
    
    #anfitrion
    #nombre
    #descripcion
    #precioPorNoche
    #moneda
    #horarioCheckIn
    #horarioCheckOut
    #direccion
    #cantHuespedesMax
    #caracteristicas = []
    #reservas = []
    #fotos = []

    // constructor de la clase
    constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax) {
        this.#anfitrion = anfitrion
        this.#nombre = nombre
        this.#descripcion = descripcion
        this.#precioPorNoche = precioPorNoche
        this.#moneda = moneda
        this.#horarioCheckIn = horarioCheckIn
        this.#horarioCheckOut = horarioCheckOut
        this.#direccion = direccion
        this.#cantHuespedesMax = cantHuespedesMax
    }

    estasDisponibleEn(rangoDeFechas) {
        return !this.reservasConfirmadas().some(reserva => reserva.rangoFechas.seSuperponeCon(rangoDeFechas))
    }

    // Para toda reserva pert. reservasConf: E reserva => reserva.rangoFechas (se superpone con) rangoFechas 
    // .... : V reserva => ! ....

    reservasConfirmadas() {
        return this.#reservas.filter((reserva) => reserva.estado == EstadoReserva.CONFIRMADA)
    }

    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return this.#precioPorNoche <= valorMaximo && this.#precioPorNoche >= valorMinimo
    }
    tenesCaracteristica(caracteristica) {
        return this.#caracteristicas.includes(caracteristica)
    }
    puedenAlojarse(cantHuespedes) {
        return cantHuespedes <= this.#cantHuespedesMax
    }

    agregarReserva(reserva) {
        this.#reservas.push(reserva)
    }

    agregarCaracteristica(caracteristica) {
        this.#caracteristicas.push(caracteristica)
    }

    get reservas() {
        return this.#reservas
    }
    
    get moneda() {
        return this.#moneda
    }
    
    get anfitrion() {
        return this.#anfitrion
    }
    get nombre() {
        return this.#nombre
    }
    get descripcion() {
        return this.#descripcion
    }
    get precioPorNoche() {
        return this.#precioPorNoche
    }
    get horarioCheckIn() {
        return this.#horarioCheckIn
    }
    get horarioCheckOut() {
        return this.#horarioCheckOut
    }
    get direccion() {
        return this.#direccion
    }
    get cantHuespedesMax() {
        return this.#cantHuespedesMax
    }

    toJson() {
        return {
            anfitrion: this.#anfitrion?.nombre,
            nombre: this.#nombre,
            descripcion: this.#descripcion,
            precioPorNoche: this.#precioPorNoche,
            moneda: this.#moneda,
            horarioCheckIn: this.#horarioCheckIn,
            horarioCheckOut: this.#horarioCheckOut,
            direccion: this.#direccion.toJson(),
            cantHuespedesMax: this.#cantHuespedesMax,
            caracteristicas: this.#caracteristicas,
            fotos: this.#fotos?.path,
        }
    }

}

const Caracteristica = {
    WIFI: "Wifi",
    PISCINA: "Piscina",
    MASCOTAS_PERMITIDAS: "Mascotas Permitidas",
    ESTACIONAMIENTO: "Estacionamiento",
}

const Moneda = {
    DOLAR_USA: "Dolar USA",
    PESO_ARG: "Peso ARG",
    REALES: "Reales",
}


module.exports = { 
    Alojamiento,  
    Caracteristica,
    Moneda
}