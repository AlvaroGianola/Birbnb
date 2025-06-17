import { Application } from "express";
import { AlojamientoController } from "src/controllers/alojamientoController.js";
import { errorHandler } from "src/middlewares/ErrorHandler.js";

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

	app.use("alojamientos", errorHandler);
}
