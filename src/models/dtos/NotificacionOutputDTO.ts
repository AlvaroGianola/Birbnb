import { ObjectId } from 'mongodb';
export class NotificacionOutputDTO {
	id: ObjectId;
	mensaje: string;
	fechaAlta: Date;
	leida: boolean;
	fechaLeida?: Date;

	constructor(
		id: ObjectId ,
		mensaje: string,
		fechaAlta: Date,
		leida: boolean,
		fechaLeida?: Date
	) {
		this.id = id;
		this.mensaje = mensaje;
		this.fechaAlta = fechaAlta;
		this.leida = leida;
		this.fechaLeida = fechaLeida;
	}
}
