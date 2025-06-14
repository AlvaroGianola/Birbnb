import { ReservaController } from "../controllers/reservaController.js";

export function registerReservaRoutes(app, getController) {
	app.get("/reservas", (req, res) =>
		getController(ReservaController).consultarHistorialUsuario(req, res)
	);

	app.get("/reservas/:id", (req, res) =>
		getController(ReservaController).findById(req, res)
	);

	app.get("/reservas/usuario/:id", (req, res) =>
		getController(ReservaController).consultarHistorialUsuario(req, res)
	);

	app.post("/reservas", (req, res) =>
		getController(ReservaController).crearSegunDisponibilidad(req, res)
	);

	app.delete("/reservas/:id", (req, res) =>
		getController(ReservaController).cancelarReserva(req, res)
	);

	app.put("/reservas/:id", (req, res) =>
		getController(ReservaController).modificarReserva(req, res)
	);
}
