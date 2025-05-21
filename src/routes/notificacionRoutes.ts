import { NotificacionController } from "../controllers/notificacionController.js";

export function registerNotificacionRoutes(app, getController) {
	app.get("/usuarios/:id/notificaciones", (req, res) =>
		getController(NotificacionController).findAllByUserId(req, res)
	);

	app.get("/notificaciones/:id", (req, res) =>
		getController(NotificacionController).findById(req, res)
	);

	app.patch("/notificaciones/:id", (req, res) =>
		getController(NotificacionController).leerNotificacion(req, res)
	);

	//app.post("/notificaciones", (req, res) =>
	//	getController(NotificacionController).create(req, res)
	//);

	//app.delete("/notificaciones/:id", (req, res) =>
	//	getController(NotificacionController).delete(req, res)
	//);

	//app.put("/notificaciones/:id", (req, res) =>
	//	getController(NotificacionController).update(req, res)
	//);
}
