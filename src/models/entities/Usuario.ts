export class Usuario {
	nombre: string;
	email: string;
	tipo: TipoUsuario;

	constructor(nombre: string, email: string, tipo: TipoUsuario) {
		this.nombre = nombre;
		this.email = email;
		this.tipo = tipo;
		this.nombre = nombre;
		this.email = email;
		this.tipo = tipo;
	}
}

export enum TipoUsuario {
	HUESPED,
	ANFITRION
}
