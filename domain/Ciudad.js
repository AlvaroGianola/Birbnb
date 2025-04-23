class Ciudad {
    #nombre
    #pais

    constructor(nombre, pais){
        this.#nombre = nombre
        this.#pais = pais
    }

    get nombre() {
        return this.#nombre
    }
    get pais() {
        return this.#pais
    }
    
}

module.exports = { Ciudad }