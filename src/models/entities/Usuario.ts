export class Usuario {
	id;
	nombre;
	email;
	tipo;
  reservas;

	constructor(nombre: string, email: string, tipo: TipoUsuario) {
		this.nombre = nombre;
		this.email = email;
		this.tipo = tipo;
    this.reservas=[];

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

