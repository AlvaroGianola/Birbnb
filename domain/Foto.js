class Foto {
    #descripcion
    #path

    constructor(descripcion, path) {
        this.#descripcion = descripcion
        this.#path = path
    }

    get descripcion() {
        return this.#descripcion
    }

    get path() {
        return this.#path
    }
    
}

module.exports = { Foto }