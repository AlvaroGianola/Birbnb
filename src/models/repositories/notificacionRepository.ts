
import { Notificacion } from "../entities/Notificacion.js";
import { NotificacionModel } from "../schemas/notificacionSchema.js";

import { Repository } from "./Repository.js";


export class NotificacionRepository {
	unaVariable: any;
	model: any;

	constructor() {
		this.model = NotificacionModel;
	}
	async findAll(filters: any = {}): Promise<Notificacion[]> {
		const query: any = {};

		if(filters.idUsuario) {
			query.usuario = filters.idUsuario;
		}

		if(filters.leida) {
			query.leida = filters.leida;
		}

		return this.model.find(query);
	}

	async findById(id: any): Promise<Notificacion> {
		const notificacion = await this.model.findById(id);
		
		return notificacion;
	}

	async save(notificacion: any): Promise<Notificacion> {
		if(notificacion.id) {
			const notificacionActualizada = await this.model.findByIdAndUpdate(
				notificacion.id,
				notificacion,
				{ new: true, runValidators: true}
			);

			return notificacionActualizada;
		} else {
			const nuevaNotificacion = new this.model(notificacion);
			const notificacionGuardada = await nuevaNotificacion.save();
			
			return notificacionGuardada;
		}
	}
}
