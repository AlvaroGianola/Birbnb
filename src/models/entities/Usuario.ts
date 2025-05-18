export class Usuario {
	#nombre;
	#email;
	#tipo;
	#reservasIDs;

	constructor(nombre: string, email: string, tipo: TipoUsuario) {
		this.#nombre = nombre;
		this.#email = email;
		this.#tipo = tipo;
		this.#reservasIDs = [];
	}

	get nombre() {
		return this.#nombre;
	}
	get email() {
		return this.#email;
	}
	get tipo() {
		return this.#tipo;
	}
	get reservas() {
		return this.#reservasIDs;
	}
	agregarReserva(reservaid) {
		this.#reservasIDs.push(reservaid);
	}
	eliminarReserva(reservaid) {
		this.#reservasIDs = this.#reservasIDs.deleteOne({_id:reservaid});
	}
}

export enum TipoUsuario {
	HUESPED,
	ANFITRION
}
