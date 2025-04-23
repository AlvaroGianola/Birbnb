class Usuario {
    #nombre
    #email
    #tipo

    constructor(nombre, email, tipo){
        this.#nombre = nombre
        this.#email = email
        this.#tipo = tipo
    }

    get nombre() {
        return this.#nombre
    }
    get email() {
        return this.#email
    }
    get tipo() {
        return this.#tipo
    }
}

const TipoUsuario = {
    HUESPED: "Huesped",
    ANFITRION: "Anfitrion"
}

module.exports = {
    Usuario,
    TipoUsuario
}