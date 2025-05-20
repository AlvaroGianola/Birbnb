import { ReservaController } from "../controllers/reservaController.js";

export function registerReservaRoutes(app, getController) {
	app.get("/reservas", (req, res) =>
		getController(ReservaController).findAll(req, res)
	);

	app.get("/reservas/:id", (req, res) =>
		getController(ReservaController).findById(req, res)
	);

	app.post("/reservas", (req, res) =>
		getController(ReservaController).create(req, res)
	);

	app.delete("/reservas/:id", (req, res) =>
		getController(ReservaController).delete(req, res)
	);

	app.put("/reservas/:id", (req, res) =>
		getController(ReservaController).update(req, res)
	);
}
