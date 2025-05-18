import { Notificacion } from "../entities/Notificacion.js";
import { NotificacionModel } from "../schemas/NotificacionSchema.js";

export class NotificacionRepository {
	model: any;

	constructor() {
		this.model = NotificacionModel;
	}
	async findAll(): Promise<Notificacion[]> {
		return this.model.find();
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
