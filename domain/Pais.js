class Pais {

    #nombre

    constructor(nombre){
        this.#nombre = nombre
    }


    get nombre() {
        return this.#nombre
    }

}

module.exports = { Pais }