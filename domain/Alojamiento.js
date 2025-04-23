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
    constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax, fotos) {
        this.#anfitrion = anfitrion
        this.#nombre = nombre
        this.#descripcion = descripcion
        this.#precioPorNoche = precioPorNoche
        this.#moneda = moneda
        this.#horarioCheckIn = horarioCheckIn
        this.#horarioCheckOut = horarioCheckOut
        this.#direccion = direccion
        this.#cantHuespedesMax = cantHuespedesMax
        this.#fotos = fotos
    }

    estasDisponibleEn(rangoDeFechas) {
        return !this.reservasConfirmadas().some(reserva => reserva.rangoFechas.seSuperponeCon(rangoDeFechas))
    }

    reservasConfirmadas() {
        return this.#reservas.filter((reserva) => reserva.getEstado == EstadoReserva.CONFIRMADA)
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

    get reserva() {
        return this.#reservas
    }
    agregarReserva(reserva) {
        this.#reservas.append(reserva)
    }
    get moneda() {
        return this.#moneda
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