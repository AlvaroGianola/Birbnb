import { AlojamientoController } from "../controllers/alojamientoController.js";

export function registerAlojamientoRoutes(app, getController) {
	app.get("/alojamientos", (req, res) =>
		getController(AlojamientoController).findDisponibles(req, res)
	);
}
