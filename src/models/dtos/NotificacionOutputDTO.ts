import { ObjectId } from "mongodb";
export class NotificacionOutputDTO {
	id: any;
	usuarioId: any;
	mensaje: string;
	fechaAlta: Date;
	leida: boolean;
	fechaLeida?: Date;

	constructor(
		id: any,
		usuarioId: any,
		mensaje: string,
		fechaAlta: Date,
		leida: boolean,
		fechaLeida?: Date
	) {
		this.id = id;
		this.usuarioId = usuarioId;
		this.mensaje = mensaje;
		this.fechaAlta = fechaAlta;
		this.leida = leida;
		this.fechaLeida = fechaLeida;
	}
}
