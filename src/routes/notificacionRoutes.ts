import { NotificacionController } from "../controllers/notificacionController.js";

export function registerNotificacionRoutes(app, getController) {
	app.get("/notificaciones", (req, res) =>
		getController(NotificacionController).findAll(req, res)
	);

	app.get("/notificaciones/:id", (req, res) =>
		getController(NotificacionController).findById(req, res)
	);

	app.post("/notificaciones", (req, res) =>
		getController(NotificacionController).create(req, res)
	);

	app.delete("/notificaciones/:id", (req, res) =>
		getController(NotificacionController).delete(req, res)
	);

	app.put("/notificaciones/:id", (req, res) =>
		getController(NotificacionController).update(req, res)
	);
}
