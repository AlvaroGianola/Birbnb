class RangoFechas {
    #fechaInicio
    #fechaFin

    constructor(fechaInicio, fechaFin) {
        this.#fechaFin = fechaFin
        this.#fechaInicio = fechaInicio
    }

    get fechaFin() {
        return this.#fechaFin
    }

    get fechaInicio() {
        return this.#fechaInicio
    }

    seSuperponeCon(otroRangoFechas) {
        return (this.#fechaFin >= otroRangoFechas.fechaInicio && this.#fechaInicio <= otroRangoFechas.fechaFin)
    }

    //             xi            xf 
    //             yi        yf   

    toJson() {
        return {
            fechaInicio: this.#fechaInicio,
            fechaFin: this.#fechaFin
        }
    }
}

module.exports = {
    RangoFechas
}