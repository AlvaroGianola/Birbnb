import { jwtCheck } from "../middlewares/JwtCheck.js";
import { NotificacionController } from "../controllers/notificacionController.js";
import { errorHandler } from "../middlewares/ErrorHandler.js";

export function registerNotificacionRoutes(app, getController, adapterJwtCheck=jwtCheck) {
	app.get("/notificaciones/usuario/yo", adapterJwtCheck, async (req, res, next) => {
		console.log("Obteniendo notificaciones del usuario actual");
		try {
			await getController(NotificacionController).findAllByUserId(
				req,
				res
			);
		} catch (err) {
			next(err);
		}
	});

	app.get("/notificaciones/:id", async (req, res, next) => {
		try {
			await getController(NotificacionController).findById(req, res);
		} catch (err) {
			next(err);
		}
	});

	app.patch("/notificaciones/:id", async (req, res, next) => {
		try {
			await getController(NotificacionController).leerNotificacion(
				req,
				res
			);
		} catch (err) {
			next(err);
		}
	});

	// app.post("/notificaciones", async (req, res, next) => {
	// 	try {
	// 		await getController(NotificacionController).create(req, res);
	// 	} catch (err) {
	// 		next(err);
	// 	}
	// });

	// app.delete("/notificaciones/:id", async (req, res, next) => {
	// 	try {
	// 		await getController(NotificacionController).delete(req, res);
	// 	} catch (err) {
	// 		next(err);
	// 	}
	// });

	// app.put("/notificaciones/:id", async (req, res, next) => {
	// 	try {
	// 		await getController(NotificacionController).update(req, res);
	// 	} catch (err) {
	// 		next(err);
	// 	}
	// });

	app.use("/notificaciones", errorHandler);
}
