/**
 * Gestión de Reservas
 * 
 * La plataforma debe permitir a los usuarios realizar reservas sobre los alojamientos disponibles. Esto implica la implementación de endpoints que gestionen el ciclo de vida de una reserva:
 * 
 * Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
 * 
 * Cancelación de una reserva antes de su fecha de inicio.
 * 
 * Consulta del historial de reservas de un usuario.
 * 
 * Modificación de una reserva dentro de las reglas establecidas por el Sistema (por ejemplo, cambios de fechas si el alojamiento sigue disponible).

 */


import { ReservaService } from "../services/reservaService.js";

import { Controller } from "./Controller.js";

export class ReservaController extends Controller {
	associatedService: ReservaService;
}
