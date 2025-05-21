/**
 * Búsqueda de Alojamientos
 *
 * Los usuarios deben poder realizar búsquedas de alojamientos en función de diferentes criterios para encontrar el lugar que mejor se adapte a sus necesidades. Se espera:
 *
 * Un endpoint para listar alojamientos disponibles, con la posibilidad de aplicar filtros como:
 *
 * Ubicación (ciudad, país, coordenadas, etc.).
 *
 * Rango de precios.
 *
 * Cantidad de huéspedes permitidos.
 *
 * Características especiales (Wi-Fi, piscina, mascotas permitidas, etc.).
 *
 * Implementación de paginación para mejorar la eficiencia de las consultas.
 *
 */


import { AlojamientoService } from "services/alojamientoService.js";

import { Controller } from "./Controller.js";

export class AlojamientoController extends Controller {
	associatedService: AlojamientoService;
}
