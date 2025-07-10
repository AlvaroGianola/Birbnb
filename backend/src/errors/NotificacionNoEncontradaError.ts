// filepath: /home/zhl/DDSo/tp-cuatrimestral-jueves-manana-ju-ma-grupo-06/backend/src/errors/NotificacionNoEncontrada.ts
import { NotFoundError } from "./PrimitiveErrors";

export class NotificacionNoEncontradaError extends NotFoundError {
	constructor(id: any) {
		super(`Notificación con id=${id} no encontrado`);
	}
}
