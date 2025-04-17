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
}

module.exports = {
    RangoFechas
}