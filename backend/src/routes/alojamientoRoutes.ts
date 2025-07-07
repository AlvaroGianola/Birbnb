import { Application } from "express";
import { AlojamientoController } from "../controllers/alojamientoController.js";
import { errorHandler } from "../middlewares/ErrorHandler.js";

export function registerAlojamientoRoutes(app: Application, getController) {
	app.get("/alojamientos", async (req, res, next) => {
		try {
			await getController(AlojamientoController).findDisponibles(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});

	app.get("/alojamientos/:id", async (req, res, next) => {
		try {
			await getController(AlojamientoController).findById(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});
	app.get("/alojamientos/:id/reservas", async (req, res, next) => {
		try {
			await getController(AlojamientoController).findReservas(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});

	app.post("/alojamientos/:id/reservas", async (req, res, next) => {
		try {
			await getController(AlojamientoController).agregarReserva(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});
	app.get("/alojamientos/:id/reservas/:reservaId", async (req, res, next) => {
		try {
			await getController(AlojamientoController).findReserva(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});

	app.delete("/alojamientos/:id/reservas/:reservaId", async (req, res, next) => {
		try {
			await getController(AlojamientoController).eliminarReserva(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});

	app.use("alojamientos", errorHandler);
}
