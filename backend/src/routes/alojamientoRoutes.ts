import { Application } from "express";
import { AlojamientoController } from "../controllers/alojamientoController.js";
import { alojamientoErrorHandler } from "middlewares/alojamientoErrorHandler.js";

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

	app.use("alojamientos", alojamientoErrorHandler);
}
