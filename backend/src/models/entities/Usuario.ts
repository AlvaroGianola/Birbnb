import { ObjectId } from "mongodb";
export class Usuario {
	id: string;
	nombre: string;
	email: string;
	tipo: TipoUsuario;
	reservasIDs;

	constructor(
		nombre: string,
		email: string,
		tipo: TipoUsuario
		//id?: ObjectId
	) {
		//this.id = id ? id : new ObjectId();
		this.nombre = nombre;
		this.email = email;
		this.tipo = tipo;
		this.reservasIDs = [];
	}

	agregarReserva(reservaid) {
		this.reservasIDs.push(reservaid);
	}
	eliminarReserva(reservaid) {
		this.reservasIDs = this.reservasIDs.deleteOne({ _id: reservaid });
	}
}

export enum TipoUsuario {
	HUESPED,
	ANFITRION
}
