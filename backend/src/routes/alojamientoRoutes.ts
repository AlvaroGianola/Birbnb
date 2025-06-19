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
			await getController(AlojamientoController).findDisponibles(
				req,
				res
			);
		} catch (error) {
			next(error);
		}
	});

	app.use("alojamientos", errorHandler);
}
