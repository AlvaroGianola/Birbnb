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
    #fotos

    // constructor de la clase
    constructor() {
        return
    }

    estasDisponibleEn(rangoDeFechas) {
        let hola = 1 + 2 == 3
        return hola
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
    ESTAIONAMIENTO: "Estacionamiento",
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