import { ObjectId } from 'mongodb';
export class Usuario {
	id;
	nombre;
	email;
	tipo;
	reservasIDs;

	constructor(id: ObjectId ,nombre: string, email: string, tipo: TipoUsuario) {
		this.id = this.nuevoId(id);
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
	nuevoId(id:ObjectId): ObjectId {
		if (id) {
			return id;
		} else {
			return new ObjectId();
		}
	}
}

export enum TipoUsuario {
	HUESPED,
	ANFITRION
}
