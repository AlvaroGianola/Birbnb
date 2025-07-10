/**
 * Visualización de notificaciones
 *
 * Los usuarios deben recibir información relevante a través de notificaciones dentro de la plataforma. Las notificaciones estarán relacionadas con:
 *
 * Confirmación de reserva.
 *
 * Recordatorios de check-in y check-out.
 *
 * Cambios en el estado de una reserva (aprobada, rechazada, cancelada).
 *
 *
 */

import { UsuarioService } from "src/services/usuarioService.js";
import { NotificacionService } from "../services/notificacionService.js";

// TODO implementar middleware de errores
export class NotificacionController {
	notificationService: NotificacionService;
	usuarioService: UsuarioService;

	constructor(
		notificationService: NotificacionService,
		usuarioService: UsuarioService
	) {
		this.notificationService = notificationService;
		this.usuarioService = usuarioService;
	}

	async findAllByUserId(req, res) {
		const usuario = await this.usuarioService.findOrCreateByKeycloakAuth(
			req.auth.payload
		);
		const filters = {
			idUsuario: usuario.id,
			leida: req.query.leida
		};
		const notificaciones = await this.notificationService.findAll(filters);
		res.json(notificaciones);
	}

	async findById(req, res) {
		const notificacion = await this.notificationService.findById(
			req.params.id
		);
		res.json(notificacion);
	}

	async leerNotificacion(req, res) {
		const notificacion = await this.notificationService.leerNotificacion(
			req.params.id
		);
		res.json(notificacion);
	}
}
