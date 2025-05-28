import { AlojamientoController } from "../controllers/alojamientoController.js";

export function registerAlojamientoRoutes(app, getController) {
	app.get("/alojamientos", (req, res) =>
		getController(AlojamientoController).findDisponibles(req, res)
	);
}
// src/routes/alojamientoRoutes.ts
/*import { Router } from "express";
import { AlojamientoController } from "../controllers/alojamientoController.js";

export function registerAlojamientoRoutes(app, getController) {
	const controller = getController(AlojamientoController);
	const router = Router();

	router.get("/", (req, res) => controller.getAll(req, res)); // ← asegúrate de que este método exista
	router.post("/", (req, res) => controller.create(req, res));
	router.delete("/:id", (req, res) => controller.deleteById(req, res));

	app.use("/alojamientos", router); // 👈 esto monta el router en /alojamientos
}*/
