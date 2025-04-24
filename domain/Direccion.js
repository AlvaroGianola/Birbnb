class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad, latitud, longitud){
        this.#calle = calle
        this.#altura = altura
        this.#ciudad = ciudad
        this.#latitud = latitud
        this.#longitud = longitud
    }

    toJson(){
        return {
            calle: this.#calle,
            altura: this.#altura,
            ciudad: this.#ciudad?.ciudad,
            latitud: this.#latitud,
            longitud: this.#longitud
        }
    }

}

module.exports = { Direccion }