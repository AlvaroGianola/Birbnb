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
    #caracteristicas
    #reservas
    #fotos

    // constructor de la clase
    constructor() {
        return
    }

    estasDisponibleEn(rangoDeFechas) {
        return true || false
    }
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return true || false
    }
    tenesCaracteristica(caracteristica) {
        return true || false
    }
    puedenAlojarse(cantHuespedes) {
        return true || false
    }

}

const Caracteristica = {
    WIFI: "Wifi",
    PISCINA: "Piscina",
    MASCOTAS_PERMITIDAS: "Mascotas Permitidas",
    ESTAIONAMIENTO: "Estacionamiento",
}