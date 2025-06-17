import { reservaErrorHandler } from "middlewares/reservaErrorHandler.js";
import { ReservaController } from "../controllers/reservaController.js";

export function registerReservaRoutes(app, getController) {
	app.get("/reservas", async (req, res, next) => {
		try {
			await getController(ReservaController).consultarHistorialUsuario(
				req,
				res
			);
		} catch (err) {
			next(err);
		}
	});

	app.get("/reservas/:id", async (req, res, next) => {
		try {
			await getController(ReservaController).findById(req, res);
		} catch (err) {
			next(err);
		}
	});

	app.get("/reservas/usuario/:id", async (req, res, next) => {
		try {
			await getController(ReservaController).consultarHistorialUsuario(
				req,
				res
			);
		} catch (err) {
			next(err);
		}
	});

	app.post("/reservas", async (req, res, next) => {
		try {
			await getController(ReservaController).crearSegunDisponibilidad(
				req,
				res
			);
		} catch (err) {
			next(err);
		}
	});

	app.delete("/reservas/:id", async (req, res, next) => {
		try {
			await getController(ReservaController).cancelarReserva(req, res);
		} catch (err) {
			next(err);
		}
	});

	app.put("/reservas/:id", async (req, res, next) => {
		try {
			await getController(ReservaController).modificarReserva(req, res);
		} catch (err) {
			next(err);
		}
	});

	app.use("/reservas", reservaErrorHandler);
}
