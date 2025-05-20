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

import { NotificacionService } from "services/notificacionService.js";
import { Controller } from "./Controller.js";

export class NotificacionController extends Controller {
	associatedService: NotificacionService;
}
