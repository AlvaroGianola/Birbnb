import { Model } from "mongoose";
import { Notificacion } from "../entities/Notificacion.js";
import { NotificacionModel } from "../schemas/notificacionSchema.js";

export class NotificacionRepository {
	model: Model<any>;

	constructor() {
		this.model = NotificacionModel;
	}

	async findAll(filters: any = {}): Promise<Notificacion[]> {
		const query: any = {};

		if (filters.idUsuario) {
			query.usuario = filters.idUsuario;
		}

		if (filters.leida) {
			query.leida = filters.leida;
		}

		return this.model.find(query).populate("usuario");
	}

	async findById(id: any): Promise<Notificacion> {
		const notificacion = await this.model.findById(id).populate("usuario");

		return notificacion;
	}

	async save(notificacion: any): Promise<Notificacion> {

		const query = notificacion.id ? { _id: notificacion.id } : { _id: new this.model()._id };
        return await this.model.findOneAndUpdate(
            query,
            notificacion,
            { 
                new: true, 
                runValidators: true,
                upsert: true
            }
        ).populate("usuario");
    }

	/*
		if (notificacion.id) {
			const notificacionActualizada = await this.model.findByIdAndUpdate(
				notificacion.id,
				notificacion,
				{ new: true, runValidators: true }
			).populate("usuario");

			return notificacionActualizada;
		} else {
			const nuevaNotificacion = new this.model(notificacion);
			const notificacionGuardada = await nuevaNotificacion.save()
		
			 notificacionGuardada.populate('usuario');
			 console.log("Notificación guardada:", notificacionGuardada);
			 return notificacionGuardada
		}
	} 
		*/

}
